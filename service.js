import TrackPlayer from 'react-native-track-player';


module.exports = async function () {
  TrackPlayer.addEventListener('remote-play', () => TrackPlayer.play());

  TrackPlayer.addEventListener('remote-pause', () => TrackPlayer.pause());

  TrackPlayer.addEventListener('remote-stop', () => TrackPlayer.destroy());

  // TrackPlayer.addEventListener('playback-queue-ended', async () => {
  //   await TrackPlayer.stop();
  //   await TrackPlayer.seekTo(0); // Remettre à zéro le temps de lecture
  //   await TrackPlayer.reset();
  // });

};