import React, { FC, useEffect, useState } from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './descplayer-screen.style';
import Slider from '@react-native-community/slider';
import TrackPlayer, {
  Capability,
  State,
  useProgress,
} from 'react-native-track-player';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { palette } from '../../theme/palette';

const songs = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/dbprojectpfe.appspot.com/o/audios%2Fc34b5_E.mp3?alt=media",
    title: 'Live Until I Die',
    artist: 'Refuzion',
    artwork: 'https://i1.sndcdn.com/artworks-000305435429-2s5v3z-t500x500.jpg',
    duration: 150,
  },
];

const DescPlayer: FC = () => {
  const progress = useProgress();
  const [isPlaying, setIsPlaying] = useState(false);
  

  useEffect(() => {
    setupPlayer();
  }, []);

  const setupPlayer = async () => {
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
      await TrackPlayer.add(songs);
    } catch (error) {
      console.log(error);
    }
  };

  const togglePlayBack = async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
    setIsPlaying(!isPlaying);
  };

  const seekForward = async () => {
    // Avance de 10 secondes (par exemple)
    await TrackPlayer.seekTo(progress.position + 5);
  };

  const seekBackward = async () => {
    // Recule de 10 secondes (par exemple)
    await TrackPlayer.seekTo(progress.position - 5);
  };


  return (
    <SafeAreaView style={styles.container}>
    <View style={styles.maincontainer}>
      <View style={styles.artworkWrapper}>
        <Image
          source={require('../../../assets/images/img2.jpeg')}
          style={styles.artworkimage}
        />
      </View>

      <View>
        <Text style={styles.titleexpo}>Expo Nom</Text>
        <Text style={styles.categ}> Expo categorie</Text>
      </View>
      <View>
        <Slider
          style={styles.progressContainer}
          value={progress.position}
          minimumValue={0}
          maximumValue={progress.duration}
          thumbTintColor={palette.colorProjet1}
          minimumTrackTintColor={palette.colorProjet1}
          maximumTrackTintColor="#FFF"
          onSlidingComplete={() => {}}
        />
        <View style={styles.progressLabelContainer}>
          <Text style={styles.progressLabelTxt}>{progress.position.toFixed(0)}</Text>
          <Text style={styles.progressLabelTxt}> {progress.duration.toFixed(0)}</Text>
        </View>
      </View>

      <View style={styles.descControls}>
        <TouchableOpacity  onPress={seekBackward}>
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

    <View style={styles.bottomContainer}>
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
    </View>
  </SafeAreaView>
  );
};

export default DescPlayer;
