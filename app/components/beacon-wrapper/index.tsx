import React, {useEffect, useRef} from 'react';
//utilisé pour détecter les balises.
import Beacons from '@hkpuits/react-native-beacons-manager';
import {PERMISSIONS} from 'react-native-permissions';
import {DeviceEventEmitter, Platform, View} from 'react-native';
//effectuer des opérations sur les tableaux.
import {cloneDeep, isArray} from 'lodash';

import {setActiveBeacon, setLiveBeacons} from '../../redux/slices/beacon.slice';
//accéder à l'état du magasin Redux et pour envoyer des actions Redux
import {useDispatch, useSelector} from '../../redux/store';
// gérer les autorisations nécessaires à la détection des balises.
import {checkPermission, checkPermissionMultiple} from '../../utils/helper';

const BeaconWrapper = ({children}: any) => {
  const {activeBeacon} = useSelector(state => state.beacon);

  const dispatch = useDispatch();
  //utilisée pour stocker les balises détectées
  const liveArray = useRef([]);

  //une fonction asynchrone qui initialise la détection des balises 
  //en utilisant les méthodes fournies par le module @hkpuits/react-native-beacons-manager
  const startDetection = async () => {
    // Cette fonction initialise les paramètres nécessaires pour la détection des balises,
    // ... y compris la configuration du canal de notification et l'activation de la numérisation en arrière-plan.
    Beacons.init(); 
    //Cette fonction spécifie que le système doit détecter les balises iBeacons.
    Beacons.detectIBeacons();
    //Cette fonction contrôle la période de numérisation (value ms 1000ms ==> 1sec)
    Beacons.setForegroundScanPeriod(1000); 

    /**
     * @description Cette fonction démarre le processus de détection des
     *  balises dans la région spécifiée (à chaque intervalle de 1 seconde)
     */
    await Beacons.startRangingBeaconsInRegion('REGION1')
      .then(() => {
        console.log('VVV:');
      })
      .catch((err: any) => {
        console.log('Error Beacons:', err);
      });

    /**
     * @description Cette ligne écoute l'événement 'beaconsDidRange',
     *  qui est déclenché chaque fois que des nouvelles balises sont détectées
     * Les balises sont triées par distance et chaque balise est transformée en un objet
     *  avec des propriétés spécifiques  et une propriété indiquant si la balise est active.
     *  Ces données transformées sont stockées dans un tableau temporaire (tmpArray).
     */
    
    DeviceEventEmitter.addListener('beaconsDidRange', data => {
      // disable the below line to console the beacon object.
      console.log('Beacons detectées !!!!!!: ,', data);
      if (
        data !== null &&
        data !== undefined &&
        data.beacons !== undefined &&
        data.beacons !== null &&
        isArray(data.beacons)
      ) {
        //fonction de comparaison compare les distances des balises associées 
        //à ces éléments pour les trier dans l'ordre croissant
         //en fonction de leur distance par rapport à l'appareil.
        const tmpArray = data.beacons
          .sort((a: any, b: any) => {
            return a.distance - b.distance;
          })
          .map((beacon: any) => {
            const beaconObj = {
              uuid: beacon.uuid,
              minor: beacon.minor,
              major: beacon.major,
              //formater la distance de la balise détectée en une chaîne de caractères avec deux décimales après la virgule
              distance: beacon.distance.toFixed(2),
              rssi: beacon.rssi,
              name:beacon.name,
              isActive: 1,
            };
            return beaconObj;
          });

    
//les données des balises transformées sont mises à jour dans l'état de l'application à l'aide de Redux.
        dispatch(setLiveBeacons(tmpArray));
      }
    });

    console.log(`Beacons ranging started succesfully!`);

    //};

    // Print a log of the detected iBeacons (1 per second)
  };
  //vérifie les autorisations nécessaires et lance la détection des balises
  useEffect(() => {
   
    checkPermissionMultiple(
      [
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        parseInt(Platform.Version.toString()) >= 30
          ? PERMISSIONS.ANDROID.BLUETOOTH_SCAN
          : '',
      ],
      PERMISSIONS.IOS.LOCATION_ALWAYS,
      startDetection,
    );

    return () => {
      console.log('Test Entered Delete Section');
      /**
       * @description Lorsque le composant est démonté, toutes les écouteurs
       *  d'événements pour 'beaconsDidRange' sont supprimés 
       * pour éviter les fuites de mémoire et les problèmes de performance.
       */
      DeviceEventEmitter.removeAllListeners('beaconsDidRange');
    };
  }, []);

  useEffect(() => {
    console.log('Current Data:', liveArray.current);
    console.log('---------------------------------------');
    console.log("test tab ",liveArray);
    
  }, [liveArray.current.length]);

  return <View style={{flex: 1}}>{children}</View>;
};

export default BeaconWrapper;
