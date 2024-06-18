
import notifee, { EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import { PERMISSIONS, request } from 'react-native-permissions';

// Get FCM token
export const getFcmToken = async () => {
  let token = null;
  await checkApplicationNotificationPermission();
  await registerAppWithFCM();
  try {
    token = await messaging().getToken();
    console.log('getFcmToken-->', token);
  } catch (error) {
    console.log('getFcmToken Device Token error ', error);
  }
  return token;
};

// Register app with FCM
export async function registerAppWithFCM() {
  console.log('registerAppWithFCM status', messaging().isDeviceRegisteredForRemoteMessages);
  if (!messaging().isDeviceRegisteredForRemoteMessages) {
    await messaging()
      .registerDeviceForRemoteMessages()
      .then(status => {
        console.log('registerDeviceForRemoteMessages status', status);
      })
      .catch(error => {
        console.log('registerDeviceForRemoteMessages error ', error);
      });
  }
}

// Check notification permission
export const checkApplicationNotificationPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
  }
  request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS)
    .then(result => {
      console.log('POST_NOTIFICATIONS status:', result);
    })
    .catch(error => {
      console.log('POST_NOTIFICATIONS error ', error);
    });
};

// Display notification
export async function onDisplayNotification(title:any, body:any, data:any) {
  console.log('onDisplayNotification: ', JSON.stringify(data));

  await notifee.requestPermission();
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  

  await notifee.displayNotification({
    title: title,
    body: body,
    data: data,
    android: {
      channelId,
      pressAction: {
        id: 'default',
      },
    },
  });

}

// Register listener for FCM
export function registerListenerWithFCM() {
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    console.log('onMessage Received: ', JSON.stringify(remoteMessage));
    if (remoteMessage?.notification?.title && remoteMessage?.notification?.body) {
      onDisplayNotification(remoteMessage.notification?.title, remoteMessage.notification?.body, remoteMessage?.data);
    }
  });
  notifee.onForegroundEvent(({ type, detail }) => {
    switch (type) {
      case EventType.DISMISSED:
        console.log('User dismissed notification', detail.notification);
        break;
      case EventType.PRESS:
        console.log('User pressed notification', detail.notification);
        break;
    }
  });

  messaging().onNotificationOpenedApp(async remoteMessage => {
    console.log('onNotificationOpenedApp Received', JSON.stringify(remoteMessage));
  });

  messaging().getInitialNotification().then(remoteMessage => {
    if (remoteMessage) {
      console.log('Notification caused app to open from quit state:', remoteMessage.notification);
    }
  });

  return unsubscribe;
}



























//version 1

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import messaging from '@react-native-firebase/messaging';

// // request permission for notification message
// export const requestUserPermission = async () => {
//   const authStatus = await messaging().requestPermission();

//   const enabled =
//     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

//   if (enabled) {
//     getFcmToken();
//   }
// };

// // get fcmToken to send notification
// export const getFcmToken = async () => {
//   let fcmToken = await AsyncStorage.getItem('fcmToken');
//   if (!fcmToken) {
//     try {
//       const token = await messaging().getToken();

//       if (token) {
//         await AsyncStorage.setItem('fcmToken', token);
//         console.log("token ",token);

//       }
//     } catch (error) {
//       console.log(`Can not get fcm token ${error}`);
//     }
//   }
// };
// export const configureFirebaseMessaging = () => {
//   messaging().onMessage(async remoteMessage => {
//     console.log('Notification reçue:', remoteMessage.notification?.body);
//     // Gérer la notification reçue ici
//   });
// };


// export const configureBackgroundNotification = () => {
//   messaging().setBackgroundMessageHandler(async remoteMessage => {
//     console.log('Message traité en arrière-plan :', remoteMessage);
//     // Vous pouvez gérer la notification reçue ici
//   });
// };