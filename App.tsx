import React, { useEffect, useState } from 'react';
import { Alert, Button, StatusBar, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AppNavigator } from './app/navigation';
import { store, useDispatch, useSelector } from './app/redux/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getFcmToken, registerListenerWithFCM } from './app/utils/notificationHelper';
import BeaconWrapper from './app/components/beacon-wrapper';
//import {  configureFirebaseMessaging, requestUserPermission } from './app/utils/notificationHelper';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [isFirst, setIsFirst] = useState<any>(null);

  
  const [token, setToken] = useState('');
  const [initialRoute, setInitialRoute] = useState('');


  useEffect(() => {
    getFcmToken();
    console.log("hiiii");
    

  }, []);

  useEffect(() => {
  
    const unsubscribe = registerListenerWithFCM();
    return unsubscribe;
    
    
  }, []);

//   useEffect(() => {
    
//  requestUserPermission();
//     getFcmToken();
//     configureFirebaseMessaging();
//    // configureBackgroundNotification()
   
//   }, []);


// const getFcmToken= async()=>{
//   const token = await AsyncStorage.getItem('fcmToken');

//   if(token){
//     setToken(token);
//     console.log(token);
    
//   }
// }




  useEffect(() => {
    const fetchIsLoggedIn = async () => {
      try {
        const val:any = await AsyncStorage.getItem("isLoggedIn");
        setIsLoggedIn(JSON.parse(val));
        console.log("val dans le stockage :", JSON.parse(val));

       
      } catch (error) {
        console.error("Erreur lors de la récupération de isLoggedIn depuis le stockage :", error);
      }
    };

    fetchIsLoggedIn();


    
  }, []);



  useEffect(() => {

    console.log("route",isLoggedIn);

    const fetchIsFirst = async () => {


      try {
        const val = await AsyncStorage.getItem("isFirst");
        console.log("is first",val);
        
        if (val === null || val === undefined) {
          setIsFirst(true);
          await AsyncStorage.setItem("isFirst", JSON.stringify(true));
        } 
      } catch (error) {
        console.error("Erreur lors de la récupération de isFirst depuis le stockage :", error);
      }
    };
  
    fetchIsFirst();
  }, []);
  

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);



//   const initialRoute = () => {


//     if (isLoggedIn) return 'tabbottom';
//  if(isFirst) return 'onboarding';

//     return 'connexion';
    
    
//   };
//   console.log("return init",initialRoute());


useEffect(() => {
  const determineInitialRoute = () => {
    if (isLoggedIn) {
      setInitialRoute('tabbottom');
    } else if (isFirst) {
      setInitialRoute('onboarding');
    } else {
      setInitialRoute('connexion');
    }
  };

  determineInitialRoute();
}, [isLoggedIn, isFirst]);

console.log("return init", initialRoute);
  return (
    <Provider store={store}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar translucent />
        {/* <BeaconWrapper> */}
        <AppNavigator initialRoute={"tabbottom"} />
        {/* </BeaconWrapper> */}
      </SafeAreaView>
    </Provider>

    
  
  );
};

export default App;


//   <View>
  //   <Text>FCM Token: {token}</Text>

  
  // </View>