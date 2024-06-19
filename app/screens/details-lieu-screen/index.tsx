import React, {FC, useEffect, useState} from 'react';
import {
  View, 
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Button,
  Modal,
  BackHandler,
} from 'react-native';
import {translate, translateText} from '../../i18n';
import {styles} from './details-lieu-screen.style';
import { palette } from '../../theme/palette';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from '../../redux/store';
import { handleHoraireByLieuId } from '../../redux/slices/horaireByLieuId.slice';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import StarRating from 'react-native-star-rating';
import Slider from '@react-native-community/slider';
import { handleLieuById } from '../../redux/slices/lieu.slice';
import { handleCategireLieuById } from '../../redux/slices/categorie.slice';
import TrackPlayer, { Capability, useProgress } from 'react-native-track-player';
import { handleScoreLieu } from '../../redux/slices/historique.slice';

const DetailsLieuScreen: FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const progress = useProgress();
  const {placeVisite,urlAudio}:any = route.params;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerSetup, setIsPlayerSetup] = useState(false);
  const [score, setScore] = useState();
  console.log('route',placeVisite,urlAudio);
  const dispatch = useDispatch();
  const place = placeVisite;
  console.log('hhhhhhhhhhhhhhhplace',place);

  const horaire = useSelector((state: any) => state.horaireByLieuId.horaires);
  const categorieLieu = useSelector((state: any) => state.categorie.categorieLieu);
  console.log("categ lieu",categorieLieu);
  
  const [isModalVisible, setModalVisible] = useState(false);
  const [rating, setRating] = useState(0);
 

  // Déterminer le jour actuel
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const jourActuel = jours[new Date().getDay()];

  // Trouver l'horaire correspondant au jour actuel
  const horaireActuel = horaire && horaire.find((horaireJour:any) => horaireJour.idJour === jourActuel);

  useEffect(()=>{
    const sendDataToBackend = async (dispatch: any) => {
      const response = await dispatch(handleLieuById(placeVisite));
      return response;
  
    };


    
    const sendHoraireToBackend = async (dispatch: any) => {
      const response = await dispatch(handleHoraireByLieuId(place && place.id));
      return response;
    };

    const sendCategorieToBackend = async (dispatch: any) => {
      const response = await dispatch(handleCategireLieuById(place && place.categorieId));
      return response;
    };

    sendDataToBackend(dispatch);
    sendCategorieToBackend(dispatch);
    sendHoraireToBackend(dispatch);

   },[dispatch,placeVisite]);

//


useEffect(()=>{
  const recupererScorelieu = async (dispatch: any) => {
    const response = await dispatch(handleScoreLieu(placeVisite.id));
    if(response.payload){

      setScore(response.payload);
      console.log("score-----------",response.payload);
      
      return response;

    }
   
  };

  recupererScorelieu(dispatch);
  

 },[dispatch]);

   const getEvaluationText = (rating: number): string => {
        switch (rating) {
          case 1:
            return 'Mauvais';
          case 2:
            return 'Médiocre';
          case 3:
            return 'Moyen';
          case 4:
            return 'Bien';
          case 5:
            return 'Excellent';
          default:
            return '';
        }
      };


  
      const [translatedName, setTranslatedName] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
      const [translatedDescription, setTranslatedDescription] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
      const [translatedCategorie, setTranslatedCategorie] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
      const [translatedDay, setTranslatedDay] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
  
      // Utilisez useEffect pour traduire le nom du lieu lorsque le composant est monté
     // Utilisez useEffect pour traduire les données du lieu lorsque le lieu est récupéré
  useEffect(() => {
    if (place) {
      const fetchTranslatedName = async () => {
        const translationName = await translateText(place.nom);
        setTranslatedName(translationName);
      };
  
      const fetchTranslatedDescription = async () => {
        const translationDescription = await translateText(place.description);
        setTranslatedDescription(translationDescription);
      };
  
      const fetchTranslatedCategorie = async () => {
        const translationCategorie = await translateText(categorieLieu.nom);
        setTranslatedCategorie(translationCategorie);
      };
  
      const fetchTranslatedDay = async () => {
        const translationDay = await translateText(horaireActuel.idJour);
        setTranslatedDay(translationDay);
      };
  
      fetchTranslatedName();
      fetchTranslatedDescription();
      fetchTranslatedCategorie();
      fetchTranslatedDay();
    }
  }, [place, categorieLieu, horaireActuel]);

  function goBackToLogin() {
    try {
      navigation.goBack();
      console.log("You wanna go back for sure?");
    } catch (error) {
      console.log(error);
    }
  }
  
  function goToForgotPassword() {
    try {
      navigation.navigate("itineraire");
    } catch (error) {
      console.log(error);
    }
    }

//traitement pour audio 

useEffect(() => {
  if (urlAudio) {
    setupPlayer(urlAudio);
  }

  const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
    handleBackPress();
    return true;
  });

  return () => {
    backHandler.remove();
  };
}, [urlAudio]);

const setupPlayer = async (url: string) => {
  try {
    await TrackPlayer.setupPlayer({});
    await TrackPlayer.updateOptions({
      capabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.SkipToNext,
        Capability.SkipToPrevious,
        Capability.Stop,
      ],
      compactCapabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.SkipToNext,
        Capability.SkipToPrevious,
        Capability.Stop,
      ],
    });
    await TrackPlayer.add({
      url: url,
      title: placeVisite.nom,
      artist: 'Narrator',
      artwork: 'https://i1.sndcdn.com/artworks-000305435429-2s5v3z-t500x500.jpg',
      duration: 150,
    });
    setIsPlayerSetup(true);
  } catch (error) {
    console.log(error);
  }
};

const handleBackPress = async () => {
  if (isPlayerSetup) {
    await TrackPlayer.pause();
    await TrackPlayer.seekTo(0);
    await TrackPlayer.stop();
    await TrackPlayer.reset();
    setIsPlayerSetup(false);
  }
  navigation.goBack();
};

const togglePlayBack = async () => {
  if (!isPlayerSetup) return;
  if (isPlaying) {
    await TrackPlayer.pause();
  } else {
    await TrackPlayer.play();
  }
  setIsPlaying(!isPlaying);
};

const seekForward = async () => {
  if (!isPlayerSetup) return;
  await TrackPlayer.seekTo(progress.position + 5);
};

const seekBackward = async () => {
  if (!isPlayerSetup) return;
  await TrackPlayer.seekTo(progress.position - 5);
};
//fin


  return (
    <>
    <ScrollView>
      <ImageBackground
              source={{ uri: place.imagelieu }}
              style={{ width: "100%", height: 500 }}
      >
        <SafeAreaView>
          <View
            style={{
              paddingHorizontal: 10,
              justifyContent: "space-between",
              flexDirection: "row",
              height: "100%",
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: palette.white,
                width: 10 * 4,
                height: 10 * 4,
                borderRadius: 10 * 2,
                justifyContent: "center",
                alignItems: "center",
                top:15,
                left:10,
              }}
              onPress={goBackToLogin}

            >
              <Ionicons
                name="chevron-back"
                color={palette.colorProjet1}
                size={10 * 3}
              />
            </TouchableOpacity>
            <View
              style={{
                alignItems: "flex-end",
                justifyContent: "space-between",
                paddingBottom: 10 * 8,
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: palette.white,
                  width: 40 * 4,
                  height: 10 * 4,
                  borderRadius: 10 * 2,
                  justifyContent: "center",
                  alignItems: "center",
                  top:15,
                  right:10,
                }}
              >
                {/* <Ionicons
                  name="heart-outline"
                  color={palette.colorProjetOrange}
                  size={10 * 3}
                /> */}
                 <View style={[{marginLeft:15}, styles.facility]}>
                  {/* <MaterialIcons name='category' size={20} color={palette.colorProjetOrange} /> */}
                  <Image
                      // source={require("../../../assets/images/dubai.jpg")}
                      source={{ uri: categorieLieu && categorieLieu.image }}
                      style={{
                        width: "20%",
                        height: "100%",
                        borderRadius: 10,
                      }}
                    />
                  <Text style={{color: palette.colorProjet1,paddingLeft:8,fontWeight:'600'}}>
                    {translatedCategorie || categorieLieu && categorieLieu.nom}
                    </Text>
              </View>

              </TouchableOpacity>
              <View>
                {/* {tour.images.map((gallery, index) => ( */}
                  <TouchableOpacity
                                      onPress={() => navigation.navigate("expos")}

                    style={{
                      width: 10 * 6,
                      height: 10 * 6,
                      padding: 10 / 2,
                      backgroundColor: palette.white,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                    key={1}

                  >
                    <Image
              // source={{ uri: place.imagelieu }}
              source={require("../../../assets/images/dame.jpg")}
              style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 10,
                      }}
                    />
                    
                  </TouchableOpacity>
                {/* ))} */}
              </View>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
      
      <View
        style={{
          backgroundColor: palette.white,
          padding: 10 * 2,
          borderRadius: 10 * 3,
          bottom: 18 * 3,
        }}
      >
        <View
          style={{ flexDirection: "row", justifyContent: "space-between" }}
        >
          <Text
            style={{
              fontSize: 10 * 2,
              fontWeight: "bold",
              color: palette.black,
            }}
          >
           {translatedName || place.nom}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
            <Text
              style={{
                fontSize: 10 * 2,
                fontWeight: "bold",
                color: palette.black,
              }}
            >
              TND {place.tarif}
            </Text>
            <Text style={{color:palette.grey}}>/{translate('personne')}</Text>
          </View>
        </View>
        <View style={{ marginVertical: 10 * 2 }}>
          <View style={{ flexDirection: "row", marginBottom: 0 * 2 }}>
            <TouchableOpacity
              style={{ paddingVertical: 10, marginRight: 10 * 2 }}
            >




             
<View>
<View>
          <Slider
            style={styles.progressContainer}
            value={progress.position}
            minimumValue={0}
            maximumValue={progress.duration}
            thumbTintColor={palette.colorProjet1}
            minimumTrackTintColor={palette.colorProjet1}
            maximumTrackTintColor="black"
            onSlidingComplete={async (value) => {
              if (isPlayerSetup) await TrackPlayer.seekTo(value);
            }}
          />
          <View style={styles.progressLabelContainer}>
            <Text style={styles.progressLabelTxt}>{progress.position.toFixed(0)}</Text>
            <Text style={styles.progressLabelTxt}>{progress.duration.toFixed(0)}</Text>
          </View>
        </View>
        </View>
        <View style={styles.descControls}>
          <TouchableOpacity onPress={seekBackward}>
            <Ionicons
              name="play-skip-back-outline"
              size={35}
              color={palette.colorProjet1}
              style={{ marginTop: 25 }}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={togglePlayBack}>
            <Ionicons
              name={isPlaying ? 'pause-circle' : 'play-circle'}
              size={75}
              color={palette.colorProjet1}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={seekForward}>
            <Ionicons
              name="play-skip-forward-outline"
              size={35}
              color={palette.colorProjet1}
              style={{ marginTop: 25 }}
            />
          </TouchableOpacity>
        </View>


            </TouchableOpacity>
            {/* <TouchableOpacity
              style={{ paddingVertical: 10, marginRight: 10 * 2 }}
            >
              <Text style={{color:palette.grey}}>{translate('scores')}</Text>
            </TouchableOpacity> */}
          </View>
          <View style={{ marginBottom: 10 * 2, flexDirection: "row" }}>
            <View style={{ flexDirection: "row" }}>
            <View
              style={{
                backgroundColor: "#FFFFFF",
                shadowColor: "#04031D",
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 6,
                shadowOpacity: 0.4, // Adjust the shadow opacity here
                padding: 5,
                borderRadius: 5,
                marginRight: 10,
                elevation: 3, // Set elevation for Android devices
              }}
            >
              <Ionicons
                name="time"
                size={10 * 3}
                color={palette.colorProjet1}
              />
            </View>
            
            


              <View style={{ marginRight: 10 * 2 }}>
                <Text
                  style={{
                    fontSize: 10 + 1,
                    marginBottom: 10 / 2,
                    textTransform: "uppercase",
                    color: palette.grey,
                  }}
                >
                  
                  {translatedDay || horaireActuel && horaireActuel.jour}
                </Text>
                {/* {horaireActuel.heureOuverture && horaireActuel.heureFermuture ? (
                <Text style={{ fontSize: 10 * 1.6, fontWeight: "700", color: palette.black }}>
                  {horaireActuel && horaireActuel.heureOuverture} {translate('pm')} - { horaireActuel && horaireActuel.heureFermuture} {translate('am')}
                </Text>
                ): (
                  <Text style={{ fontSize: 10 * 1.6, fontWeight: "700", color: palette.black }}>
                    {translate('fermer')}
                  </Text>
                )} */}
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View
                style={{
                  backgroundColor: palette.white,
                  shadowColor: palette.black,
                  shadowOffset: { width: 0, height: 10 },
                  shadowRadius: 10 / 2,
                  shadowOpacity: 0.4,
                  padding: 10 / 2,
                  borderRadius: 10 / 2,
                  marginRight: 10,
                  elevation: 3, // Set elevation for Android devices

                }}
              >
                <Ionicons
                  name="star"
                  size={10 * 3}
                  color={palette.colorProjet1}
                />
              </View>
              <View style={{ marginRight: 10 * 2 }}>
                <Text
                  style={{
                    fontSize: 10 + 1,
                    marginBottom: 10 / 2,
                    textTransform: "uppercase",
                    color: palette.grey,
                  }}
                >
                  {translate('scores')}
                </Text>
                <Text style={{ fontSize: 10 * 1.6, fontWeight: "700", color: palette.black }}>
                {/* {place.tarif} {translate('sur')} 5 */} Excellent
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Text style={{ color: palette.grey }}>
            {translatedDescription || place.description}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
    <View
      style={{ position: "absolute", bottom: 10 * 2, width: "100%" }}
    >
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          backgroundColor: palette.colorProject,
          padding: 10 * 1.5,
          marginHorizontal: 10 * 1.6,
          borderRadius: 10 * 2,
          flexDirection: "row",
          justifyContent: "center",
        }}

      >
        <Text
          style={{
            color: palette.white,
            fontSize: 10 * 2,
            fontWeight: "bold",
            marginRight: 7 * 7,
            marginLeft: 7 * 7,
          }}
        >
          {translate('terminer')}
        </Text>
        {/* <MaterialIcons
          name="terminal"
          size={10 * 3}
          color={palette.white}
        /> */}
      </TouchableOpacity>
      <Modal visible={isModalVisible} animationType="slide" transparent>
         <View style={styles.centeredView}>
          <View style={styles.modalContent}>
             <Text style={styles.title}>{translate('model')}</Text>
             <StarRating
              disabled={false}
              maxStars={5}
              rating={rating}
              selectedStar={(rating) => setRating(rating)}
              fullStarColor={'gold'}
              starSize={40}
              animation="rotate"
            />
            <Text style={styles.evaluationText}>{getEvaluationText(rating)}</Text>
            <Button title={translate('quitter') || 'Quitter'}  onPress={() => setModalVisible(false)} color={palette.colorProject}/>
            </View>
        </View>
      </Modal>
    </View>
  </>
  );
};

export default DetailsLieuScreen;
