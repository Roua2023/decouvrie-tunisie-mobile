/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import TrackPlayer from "react-native-track-player"
import messaging from '@react-native-firebase/messaging';
//import { Linking } from 'react-native';

// import messaging from '@react-native-firebase/messaging';

// messaging().setBackgroundMessageHandler(async remoteMessage => {
//     console.log('Message handled in the background!', remoteMessage);
// });


TrackPlayer.registerPlaybackService(() => require("./service.js"))
AppRegistry.registerComponent(appName, () => App);
