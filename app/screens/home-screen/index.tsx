
// import React, { FC, useState } from 'react';
// import { View, Text, Button, Modal, StyleSheet } from 'react-native';
// import { useDispatch } from '../../redux/store';
// import { onDisplayNotification } from '../../utils/notificationHelper';
// import StarRating from 'react-native-star-rating';
// import { palette } from '../../theme/palette';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const HomeScreen: FC = () => {
//   const dispatch = useDispatch();
//   const [isModalVisible, setModalVisible] = useState(false);
//   const [rating, setRating] = useState(0);
//   const sendNotification = async () => {
//     try {
//       const value = await AsyncStorage.getItem('notificationsEnabled');
//       console.log("la notif", value);
//       if (value === "true") {
//         await onDisplayNotification('Test Notification', 'Bonjour roua', { key: 'lieu a proximité' });
//         console.log('Notification envoyée avec succès');
//       }
//     } catch (error) {
//       console.error('Erreur lors de l\'envoi de la notification :', error);
//     }
//   };
  

//   const getEvaluationText = (rating: number): string => {
//     switch (rating) {
//       case 1:
//         return 'Mauvais';
//       case 2:
//         return 'Médiocre';
//       case 3:
//         return 'Moyen';
//       case 4:
//         return 'Bien';
//       case 5:
//         return 'Excellent';
//       default:
//         return '';
//     }
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Écran d'accueil</Text>
//       <Button title="Envoyer une notification" onPress={sendNotification} />
//       <Button title="Évaluer un lieu" onPress={() => setModalVisible(true)} />
//       <Modal visible={isModalVisible} animationType="slide" transparent>
//         <View style={styles.centeredView}>
//           <View style={styles.modalContent}>
//             <Text style={styles.title}>Évaluez votre visite</Text>
//             <StarRating
//               disabled={false}
//               maxStars={5}
//               rating={rating}
//               selectedStar={(rating) => setRating(rating)}
//               fullStarColor={'gold'}
//               starSize={40}
//               animation="rotate"
//             />
//             <Text style={styles.evaluationText}>{getEvaluationText(rating)}</Text>
//             <Button  title="Quiter" onPress={() => setModalVisible(false)} color={palette.colorProject}/>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   centeredView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 20,
//     alignItems: 'center',
//     elevation: 5,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 30,
//   },
//   evaluationText: {
//     marginTop: 20,
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });

// export default HomeScreen;

/*
import React, { FC, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from '../../redux/store';
import { onDisplayNotification } from '../../utils/notificationHelper';

const HomeScreen: FC = () => {
  const dispatch = useDispatch();

  const sendNotification = async () => {
    try {
      await onDisplayNotification('Décoverie Tunisie', 'le site culturel "Carthage National" est à proximité de vous: ',  { key: 'Carthage National' });
      console.log('Notification envoyée avec succès');
    } catch (error) {
      console.error('Erreur lors de l\'envoi de la notification :', error);
    }
  };

  return (


    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Écran d\'accueil</Text>
      <Button title="Envoyer une notification" onPress={sendNotification} />
    </View>
    
  );
};

export default HomeScreen;
*/



import React, { FC, useEffect, useState } from 'react';
import { translate, translateText  } from '../../i18n';
import GoogleMapView from '../../components/google-map-view-section';
import LieuProximity from '../../components/lieuxProximity';
import CategoriesList from '../../components/categorieslieux';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { palette } from '../../theme/palette';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from '../../redux/store';
import Header from '../../components/header';
import { handlePresenceVisiteurInLieu } from '../../redux/slices/lieu.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { convertireTextVersAudioEtStokerLieux } from '../../redux/slices/audio.slice';
import { onDisplayNotification } from '../../utils/notificationHelper';


interface DataType {
  adresse: string;
  categorieId: string;
  description: string;
  id: string;
  imagelieu: string;
  latitude: number;
  longitude: number;
  nom: string;
  responsableId: string;
  tarif: number;
}

const HomeScreen: FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { lat, lng }: any = route.params || {};
console.log("helooooooooooooooo",lat,lng);

  const dispatch = useDispatch();
  const [place, setPlace]: any = useState({});
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const placeVisite = useSelector((state: any) => state.lieuProximity.lieuVisite);
  console.log('place visite home*****************',placeVisite)


  useEffect(() => {
    const fetchData = async () => { 
            const data = { lat: lat, lng:lng };
            console.log("lat long rouaaaaaaaaaa",data);
            
            const response = await dispatch(handlePresenceVisiteurInLieu(data));
            console.log('place visite home',placeVisite)
            console.log(response)
            setPlace(response.payload);     
    };
    fetchData();
  }, [dispatch, lat, lng]);

  // useEffect(() => {
  //   const sendDataToBackend = async () => {
  //     if (lat !== undefined && lng !== undefined) {
  //       const data = { lat: parseFloat(lat), lng: parseFloat(lng) };
  //       const response = await dispatch(handlePresenceVisiteurInLieu(data));
  //       setPlace(response.payload);
  //     } else {
  //       console.log('Latitude or Longitude is undefined');
  //     }
  //   };

  //   sendDataToBackend();
  // }, [dispatch, lat, lng]);

  const handledetailVisite = async (Donneeslieu: any) => {
      const visiteur = await AsyncStorage.getItem('visiteur');
      if (visiteur) {
        const parsedVisiteur = JSON.parse(visiteur);
        const visitorId = parsedVisiteur.id;
        const response = await dispatch(convertireTextVersAudioEtStokerLieux({ visitorId, lang: 'fr', text: placeVisite.description }));
        if (response.payload) {
          const storedAudioURL = response.payload;
          navigation.navigate('detailsLieu', { placeVisite: placeVisite , urlAudio: storedAudioURL });
        }
      }
    };
    //  navigation.navigate('detailsLieu', { placeVisite: placeVisite.id });
  

  const [translatedName, setTranslatedName] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
  useEffect(() => {
    const fetchTranslatedName = async () => {
      if (place && place.nom) {
        const translation = await translateText(place.nom);
        setTranslatedName(translation);
      }
    };
    fetchTranslatedName();
  }, [place]);
  

  return (
    <>
      <View>
        <Header />
      </View>
      <ScrollView style={{ backgroundColor: palette.darkWhite, flex: 1 }}>
        {placeVisite ? (
          <TouchableOpacity
            onPress={() =>handledetailVisite(placeVisite)}
            style={{
              width: 325,
              height: 140,
              borderRadius: 10,
              overflow: 'hidden',
              left: '4%',
              // top: '2%',
            }}
          >
            <ImageBackground
              source={{ uri: placeVisite.imagelieu }}
              style={{
                width: '100%',
                height: '100%',
                justifyContent: 'flex-end',
              }}
              resizeMode="cover"
            >
              <View
                style={{
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  padding: 8,
                  borderRadius: 12,
                  position: 'absolute',
                  top: 8,
                  left: 8,
                }}
              >
                <Text
                  style={{
                    color: palette.white,
                    fontSize: 25,
                    fontWeight: 'bold',
                  }}
                >
                  {/* { placeVisite && placeVisite.nom} */}
                  {translatedName || placeVisite && placeVisite.nom}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  padding: 8,
                  borderRadius: 12,
                }}
              >
                <Text
                  style={{
                    color: 'white',
                    fontSize: 14,
                    marginBottom: 4,
                    flexWrap: 'wrap',
                  }}
                >
                  {translate('msg2')}
                </Text>
                <View
                  style={{
                    // flexDirection: 'row',
                    // alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 18,
                      fontWeight: 'bold',
                    }}
                  >
                  {translate('commencer')}

                  </Text>
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ) : null}

        <GoogleMapView lat={lat} lng={lng} />
        <CategoriesList onCategorySelect={setSelectedCategoryId} />
        <LieuProximity selectedCategoryId={selectedCategoryId} />
      </ScrollView>
    </>
  );
};

export default HomeScreen;