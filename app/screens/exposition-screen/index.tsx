import React, { FC, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, FlatList, Switch, Image, Animated, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from '../../redux/store';
import { getExposByidsBeacons } from '../../redux/slices/expos.slice'; // Assurez-vous d'avoir cette action
import Header from '../../components/header';
import { convertireTextVersAudioEtStoker } from '../../redux/slices/audio.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './exposition-screen.style';
import { recupererExpositionParCode } from '../../redux/slices/exposCode.slice';
import { onDisplayNotification } from '../../utils/notificationHelper';

const ExpoCard = ({ expo, onPress }: any) => {
  const [opacity] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <TouchableOpacity style={styles.expoCard} onPress={onPress}>
      <Image source={{ uri: expo.image }} style={styles.expoImage} />
      <Animated.View style={[styles.hoverTextContainer, { opacity }]}>
        <Text style={styles.hoverText}>Découvrir son histoire...</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const ExpositionScreen: FC = () => {
  const navigation = useNavigation<any>();
  const [bluetoothEnabled, setBluetoothEnabled] = useState<boolean>(true);
  const [codeModeEnabled, setCodeModeEnabled] = useState<boolean>(false);
  const [code, setCode] = useState<string>('');
  const [expoByCode, setExpoByCode] = useState<any>(null);
  const dispatch = useDispatch();
  const expositions = useSelector((state: any) => state.expo.expos);
  console.log("expooooooooooooooo",expositions);
  
  const beacons = useSelector((state: any) => state.beacon.liveBeacons);
console.log("hhiiiiiiiiiiiiiiiiiiiiiiiii beacons",beacons);

  const toggleBluetoothSwitch = () => {
    if (!bluetoothEnabled) {
      setBluetoothEnabled(true);
      setCodeModeEnabled(false);
      setExpoByCode(null);
      setCode('');
    } else {
      setBluetoothEnabled(false);
    }
  };

  const toggleCodeModeSwitch = () => {
    if (!codeModeEnabled) {
      setCodeModeEnabled(true);
      setBluetoothEnabled(false);
      setExpoByCode(null);
    } else {
      setCodeModeEnabled(false);
      setCode('');
    }
  };

  // useEffect(() => {
  //   if (bluetoothEnabled) {
  //     const ids = ["7a891", "431a4"];
  //      // const ids = beacons.map((beacon: any) => beacon.uuid); 
  //     dispatch(getExposByidsBeacons(ids));
  //   }
  // }, [bluetoothEnabled, beacons, dispatch]);


  useEffect(() => {
  
      const filteredBeacons = beacons.filter((beacon: any) => beacon.proximity === 'immediate' || beacon.proximity === 'near');
      const ids = beacons.map((beacon: any) => beacon.uuid);
      console.log("expooooooooooooooo filter",filteredBeacons);
console.log("idssssssssssssssss",ids);

      dispatch(getExposByidsBeacons(ids));
  
    console.log("expooooooooooooooo",expositions);

  }, [beacons, dispatch]);


  const handleGetExpoByCode = async () => {
    const response = await dispatch(recupererExpositionParCode(code));
    if (response.payload) {
      setExpoByCode(response.payload);
    }
  };

  const genererAudioEtNaviguerVersDetails = async (expo: any) => {
    const visiteur = await AsyncStorage.getItem('visiteur');
    if (visiteur) {
      const parsedVisiteur = JSON.parse(visiteur);
      const visitorId = parsedVisiteur.id;
      const response = await dispatch(convertireTextVersAudioEtStoker({ visitorId, lang: 'fr', text: expo.description }));
      if (response.payload) {
        const storedAudioURL = response.payload;
        navigation.navigate('detailsexpo', { expo: expo, urlAudio: storedAudioURL });
      }
    }
  };
//notif
useEffect(() => {
  const sendNotificationsForNearbyExpos = async () => {
    expositions.forEach((expo: any) => {
      try {
        onDisplayNotification(
          'Décoverie Tunisie',
          `L'exposition "${expo.nom}" est à proximité de vous.`,
          { key: expo.nom }
        );
        console.log('Notification envoyée avec succès pour:', expo.nom);
      } catch (error) {
        console.error('Erreur lors de l\'envoi de la notification pour:', expo.nom, error);
      }
    });
  };

  sendNotificationsForNearbyExpos();
}, [expositions]);

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <View style={styles.mainContainer}>
        <View>
          <Text style={styles.mainTitle}>Découvrir les expositions à proximité de vous</Text>
          <Text style={styles.secondTitle}>Via</Text>
          <View style={styles.container}>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Bluetooth</Text>
              <Switch
                trackColor={{ false: "#ddd", true: "#00949F" }}
                thumbColor={bluetoothEnabled ? "#FFA500" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleBluetoothSwitch}
                value={bluetoothEnabled}
                style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
              />
            </View>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Un code</Text>
              <Switch
                trackColor={{ false: "#ddd", true: "#00949F" }}
                thumbColor={codeModeEnabled ? "#FFA500" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleCodeModeSwitch}
                value={codeModeEnabled}
                style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
              />
            </View>
          </View>
          {codeModeEnabled && (
            <View style={styles.codeInputContainer}>
              <TextInput
                style={styles.codeInput}
                placeholder="Entrez le code de l'exposition "
                value={code}
                onChangeText={setCode}
              />
              <TouchableOpacity style={styles.codeButton} onPress={handleGetExpoByCode}>
                <Text style={styles.codeButtonText}>Trouver</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <View style={{ flex: 1, marginTop: "0%" }}>
          <FlatList
            data={expoByCode ? [expoByCode] : expositions}
            numColumns={1}
            contentContainerStyle={{ gap: 10, paddingBottom: 20, margin: "4%" }}
            keyExtractor={(item, idx) => item.nom}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ExpoCard
                expo={item}
                onPress={() => genererAudioEtNaviguerVersDetails(item)}
              />
            )}
            ListHeaderComponentStyle={{ marginVertical: 10 }}
            ListHeaderComponent={() => <View />}
          />
        </View>
      </View>
    </View>
  );
};

export default ExpositionScreen;


































// import React, { FC, useEffect, useState } from 'react';
// import { Text, TouchableOpacity, View, FlatList, Switch, Image, Animated, StyleSheet } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useDispatch, useSelector } from '../../redux/store';
// import { getExposByidsBeacons } from '../../redux/slices/expos.slice';
// import Header from '../../components/header';
// import { convertireTextVersAudioEtStoker } from '../../redux/slices/audio.slice';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { palette } from '../../theme/palette';
// import { styles } from './exposition-screen.style';

// const ExpoCard = ({ expo, onPress }:any) => {
//   const [opacity] = useState(new Animated.Value(0));

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(opacity, {
//           toValue: 1,
//           duration: 1000,
//           useNativeDriver: true,
//         }),
//         Animated.timing(opacity, {
//           toValue: 0,
//           duration: 1000,
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   }, []);

//   return (
//     <TouchableOpacity style={styles.expoCard} onPress={onPress}>
//       <Image source={{ uri: expo.image }} style={styles.expoImage} />
//       <Animated.View style={[styles.hoverTextContainer, { opacity }]}>
//         <Text style={styles.hoverText}>Découvrir son histoire...</Text>
//       </Animated.View>
//     </TouchableOpacity>
//   );
// };

// const ExpositionScreen: FC = () => {
//   const navigation = useNavigation<any>();
//   const [bluetoothEnabled, setBluetoothEnabled] = useState<boolean>(true);
//   const [codeModeEnabled, setCodeModeEnabled] = useState<boolean>(false);
//   const dispatch = useDispatch();
//   const expositions = useSelector((state: any) => state.expo.expos);
//   const beacons = useSelector((state: any) => state.beacon.liveBeacons);

//   const toggleBluetoothSwitch = () => setBluetoothEnabled((previousState) => !previousState);
//   const toggleCodeModeSwitch = () => setCodeModeEnabled((previousState) => !previousState);

//   useEffect(() => {
//     const ids = ["7a891","431a4"];
//     dispatch(getExposByidsBeacons(ids));
//   }, [beacons, dispatch]);

//   const genererAudioEtNaviguerVersDetails = async (expo: any) => {
//     const visiteur = await AsyncStorage.getItem('visiteur');
//     if (visiteur) {
//       const parsedVisiteur = JSON.parse(visiteur);
//       const visitorId = parsedVisiteur.id;
//       const response = await dispatch(convertireTextVersAudioEtStoker({ visitorId, lang: 'fr', text: expo.description }));
//       if (response.payload) {
//         const storedAudioURL = response.payload;
//         navigation.navigate('detailsexpo', { expo: expo, urlAudio: storedAudioURL });
//       }
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <Header />
//       <View style={styles.mainContainer}>
//         <View>
//           <Text style={styles.mainTitle}>Découvrir les expositions à proximité de vous</Text>
//           <Text style={styles.secondTitle}>Via</Text>
//           <View style={styles.container}>
//             <View style={styles.switchContainer}>
//               <Text style={styles.switchLabel}>Bluetooth</Text>
//               <Switch
//                 trackColor={{ false: "#ddd", true: "#00949F" }}
//                 thumbColor={bluetoothEnabled ? "#FFA500" : "#f4f3f4"}
//                 ios_backgroundColor="#3e3e3e"
//                 onValueChange={toggleBluetoothSwitch}
//                 value={bluetoothEnabled}
//                 style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
//               />
//             </View>
//             <View style={styles.switchContainer}>
//               <Text style={styles.switchLabel}>Un code</Text>
//               <Switch
//                 trackColor={{ false: "#ddd", true: "#00949F" }}
//                 thumbColor={codeModeEnabled ? "#FFA500" : "#f4f3f4"}
//                 ios_backgroundColor="#3e3e3e"
//                 onValueChange={toggleCodeModeSwitch}
//                 value={codeModeEnabled}
//                 style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
//               />
//             </View>
//           </View>
//         </View>
//         <View style={{ flex: 1, marginTop: "0%" }}>
//           <FlatList
//             data={expositions}
//             numColumns={1}
//             contentContainerStyle={{ gap: 10, paddingBottom: 20, margin: "4%" }}
//             keyExtractor={(item, idx) => item.nom}
//             showsVerticalScrollIndicator={false}
//             renderItem={({ item }) => (
//               <ExpoCard
//                 expo={item}
//                 onPress={() => genererAudioEtNaviguerVersDetails(item)}
//               />
//             )}
//             ListHeaderComponentStyle={{ marginVertical: 10 }}
//             ListHeaderComponent={() => <View />}
//           />
//         </View>
//       </View>
//     </View>
//   );
// };


// export default ExpositionScreen;
