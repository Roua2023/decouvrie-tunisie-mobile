import React, { useEffect, useState } from 'react';
import { StatusBar, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AppNavigator } from './app/navigation';
import { store } from './app/redux/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import {  requestUserPermission } from './app/utils/notificationHelper';
import messaging from '@react-native-firebase/messaging';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [isFirst, setIsFirst] = useState<any>(null);


  const [token, setToken] = useState('');
  useEffect(() => {
    
 requestUserPermission();
    getFcmToken();
     
   
  }, []);


const getFcmToken= async()=>{
  const token = await AsyncStorage.getItem('fcmToken');

  if(token){
    setToken(token);
    console.log(token);
    
  }
}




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



  const initialRoute = () => {


    if (isLoggedIn) return 'tabbottom';
 if(isFirst) return 'onboarding';

    return 'tabbottom';
    
    
  };
  console.log("return init",initialRoute());
  return (
    // <Provider store={store}>
    //   <SafeAreaView style={{ flex: 1 }}>
    //     <StatusBar translucent />
    //     <AppNavigator initialRoute={initialRoute} />
    //   </SafeAreaView>
    // </Provider>
    <View>
    <Text>FCM Token: {token}</Text>
  </View>
  );
};

export default App;
