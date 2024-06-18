import React, { FC, useEffect, useState } from 'react';
import { BackHandler, Image, Text, View, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './detailsexpo-screen.style';
import Slider from '@react-native-community/slider';
import TrackPlayer, { Capability, useProgress } from 'react-native-track-player';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { palette } from '../../theme/palette';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { convertireTextVersAudioEtStoker } from '../../redux/slices/audio.slice';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const DetailsExpoScreen: FC = () => {
  const route = useRoute();
  const { expo, urlAudio }: any = route.params;
  const progress = useProgress();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerSetup, setIsPlayerSetup] = useState(false);
 // const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);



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
        title: expo.nom,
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

  // const toggleDescription = () => {
  //   setIsDescriptionExpanded(!isDescriptionExpanded);
  // };
  

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.maincontainer}>
        <View style={styles.artworkWrapper}>
          <Image
          source={{ uri: expo.image }}
            style={styles.artworkimage}
          />
        </View>

        <View>
          <Text style={styles.titleexpo}>{expo.nom}</Text>
          <Text style={styles.categ}>{expo.categorie}</Text>
        <TouchableOpacity onPress={toggleModal}  style={styles.desciptionContainer}>
          <MaterialIcons name="read-more" size={45} color={palette.colorProjet1} />
        </TouchableOpacity>
     
        </View>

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
      </View>
      {/* <View style={styles.bottomContainer}>
        <TouchableOpacity onPress={toggleModal}>
          <MaterialIcons name="read-more" size={30} color={palette.colorProjet1} />
        </TouchableOpacity>
      </View> */}

      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={toggleModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView style={styles.descriptionContainer}>
              <Text style={styles.descriptionText}>{expo.description}</Text>
            </ScrollView>
            <TouchableOpacity onPress={toggleModal} style={styles.closeButton}>
              <Ionicons name="close-circle-outline" size={30} color={palette.colorProjet1} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      {/* <View style={styles.bottomContainer}>
        <TouchableOpacity onPress={toggleDescription}>
          <Text style={styles.expandButton}>
            {isDescriptionExpanded ? 'Voir moins' : 'Voir plus'}
          </Text>
        </TouchableOpacity>
        {isDescriptionExpanded ? (
          <ScrollView style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>{expo.description}</Text>
          </ScrollView>
        ) : (
          <View style={styles.descriptionPreview}>
            <Text numberOfLines={3} ellipsizeMode="tail" style={styles.descriptionText}>
              {expo.description}
            </Text>
          </View>
        )}
      </View> */}




      {/* <View style={styles.bottomContainer}>
        <View style={styles.bottomControls}>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={30} color={palette.colorProjet1} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="repeat" size={30} color={palette.colorProjet1} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="share-outline" size={30} color={palette.colorProjet1} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="ellipsis-horizontal" size={30} color={palette.colorProjet1} />
          </TouchableOpacity>
        </View>

        
      </View> */}
    </SafeAreaView>
  );
};

export default DetailsExpoScreen;





// import React, { FC, useEffect, useState } from 'react';
// import { Image, Text, View, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { styles } from './detailsexpo-screen.style';
// import Slider from '@react-native-community/slider';
// import TrackPlayer, { Capability, useProgress } from 'react-native-track-player';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { palette } from '../../theme/palette';
// import { useRoute } from '@react-navigation/native';
// import { useDispatch, useSelector } from 'react-redux';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { convertireTextVersAudioEtStoker } from '../../redux/slices/audio.slice';



// const songs = [
//   {
//     url: "https://firebasestorage.googleapis.com/v0/b/dbprojectpfe.appspot.com/o/audios%2Fc34b5_E.mp3?alt=media",
//     title: 'Live Until I Die',
//     artist: 'Refuzion',
//     artwork: 'https://i1.sndcdn.com/artworks-000305435429-2s5v3z-t500x500.jpg',
//     duration: 150,
//   },
// ];
// const DetailsExpoScreen: FC = () => {
//   const route = useRoute();
//   const { expo }: any = route.params;
//   const progress = useProgress();
//   const dispatch = useDispatch<any>();
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isPlayerSetup, setIsPlayerSetup] = useState(false); // État pour suivre la configuration du lecteur
//   const audioURL = useSelector((state: any) => state.audioexpo.urlAudio);




//   useEffect(() => {
//     setupPlayer();
//   }, []);

//   const setupPlayer = async () => {
//     try {
//       await TrackPlayer.setupPlayer({});
//       await TrackPlayer.updateOptions({
//         capabilities: [
//           Capability.Play,
//           Capability.Pause,
//           Capability.SkipToNext,
//           Capability.SkipToPrevious,
//           Capability.Stop,
//         ],
//         compactCapabilities: [
//           Capability.Play,
//           Capability.Pause,
//           Capability.SkipToNext,
//           Capability.SkipToPrevious,
//           Capability.Stop,
//         ],
//       });
//       await TrackPlayer.add(songs);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const togglePlayBack = async () => {
//     if (isPlaying) {
//       await TrackPlayer.pause();
//     } else {
//       await TrackPlayer.play();
//     }
//     setIsPlaying(!isPlaying);
//   };

//   const seekForward = async () => {
//     // Avance de 10 secondes (par exemple)
//     await TrackPlayer.seekTo(progress.position + 5);
//   };

//   const seekBackward = async () => {
//     // Recule de 10 secondes (par exemple)
//     await TrackPlayer.seekTo(progress.position - 5);
//   };


  
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.maincontainer}>
//         <View style={styles.artworkWrapper}>
//           <Image
//             source={require('../../../assets/images/img2.jpeg')}
//             style={styles.artworkimage}
//           />
//         </View>

//         <View>
//           <Text style={styles.titleexpo}>{expo.title}</Text>
//           <Text style={styles.categ}>{expo.categorie}</Text>
//         </View>

//         <View>
//           <Slider
//             style={styles.progressContainer}
//             value={progress.position}
//             minimumValue={0}
//             maximumValue={progress.duration}
//             thumbTintColor={palette.colorProjet1}
//             minimumTrackTintColor={palette.colorProjet1}
//             maximumTrackTintColor="#FFF"
//             onSlidingComplete={async (value) => {
//               if (isPlayerSetup) await TrackPlayer.seekTo(value);
//             }}
//           />
//           <View style={styles.progressLabelContainer}>
//             <Text style={styles.progressLabelTxt}>{progress.position.toFixed(0)}</Text>
//             <Text style={styles.progressLabelTxt}>{progress.duration.toFixed(0)}</Text>
//           </View>
//         </View>

//         <View style={styles.descControls}>
//           <TouchableOpacity onPress={seekBackward}>
//             <Ionicons
//               name="play-skip-back-outline"
//               size={35}
//               color={palette.colorProjet1}
//               style={{ marginTop: 25 }}
//             />
//           </TouchableOpacity>

//           <TouchableOpacity onPress={togglePlayBack}>
//             <Ionicons
//               name={isPlaying ? 'pause-circle' : 'play-circle'}
//               size={75}
//               color={palette.colorProjet1}
//             />
//           </TouchableOpacity>

//           <TouchableOpacity onPress={seekForward}>
//             <Ionicons
//               name="play-skip-forward-outline"
//               size={35}
//               color={palette.colorProjet1}
//               style={{ marginTop: 25 }}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View style={styles.bottomContainer}>
//         <View style={styles.bottomControls}>
//           <TouchableOpacity>
//             <Ionicons name="heart-outline" size={30} color={palette.colorProjet1} />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Ionicons name="repeat" size={30} color={palette.colorProjet1} />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Ionicons name="share-outline" size={30} color={palette.colorProjet1} />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Ionicons name="ellipsis-horizontal" size={30} color={palette.colorProjet1} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default DetailsExpoScreen;




// useEffect(() => {
  //   const setupPlayerAndLoadAudio = async () => {
  //     await convertireTextVersAudio();
  //     await setupPlayer();
  //   };

    

  //   return () => {
  //     TrackPlayer.reset();
  //   };
  // }, [audioURL]);

  // const convertireTextVersAudio = async () => {
  //   const visiteur = await AsyncStorage.getItem('visiteur');
  //   if (visiteur) {
  //     const parsedVisiteur = JSON.parse(visiteur);
  //     const visitorId = parsedVisiteur.id;
  //     await dispatch(convertireTextVersAudioEtStoker({ visitorId, lang: 'fr', text: expo.description }));
  //   }
  // };

  // const setupPlayer = async () => {
  //   try {
  //     await TrackPlayer.setupPlayer({});
  //     await TrackPlayer.updateOptions({
  //       capabilities: [
  //         Capability.Play,
  //         Capability.Pause,
  //         Capability.SkipToNext,
  //         Capability.SkipToPrevious,
  //         Capability.Stop,
  //       ],
  //       compactCapabilities: [
  //         Capability.Play,
  //         Capability.Pause,
  //         Capability.SkipToNext,
  //         Capability.SkipToPrevious,
  //         Capability.Stop,
  //       ],
  //     });
  //     if (audioURL) {
  //       await TrackPlayer.add({
  //         url: audioURL,
  //         title: expo.nom,
  //         artist: expo.nom,
  //         artwork: expo.image,
  //       });
  //     }
  //     // setIsPlayerSetup(true); // Marque la fin de la configuration du lecteur
  //   } catch (error) {
  //     console.error('Error setting up player:', error);
  //   }
  // };

  // const togglePlayBack = async () => {
  //   if (!isPlayerSetup) return; // Vérifie si le lecteur est configuré avant de jouer/pauser

  //   if (isPlaying) {
  //     await TrackPlayer.pause();
  //   } else {
  //     await TrackPlayer.play();
  //   }
  //   setIsPlaying(!isPlaying);
  // };

  // const seekForward = async () => {
  //   if (!isPlayerSetup) return; // Vérifie si le lecteur est configuré avant d'effectuer une recherche
  //   await TrackPlayer.seekTo(progress.position + 5);
  // };

  // const seekBackward = async () => {
  //   if (!isPlayerSetup) return; // Vérifie si le lecteur est configuré avant d'effectuer une recherche
  //   await TrackPlayer.seekTo(progress.position - 5);
  // };
