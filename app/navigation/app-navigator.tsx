import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import HomeScreen from '../screens/home-screen';
import Profil from '../screens/profil-screen';
import ExpositionScreen from '../screens/exposition-screen';
import Connexion from '../screens/connexion-screen';
import DescPlayer from '../screens/descplayer-screen';
import DetailsLieuScreen from '../screens/details-lieu-screen';
import DetailsExpoScreen from '../screens/detailsexpo-screen';
import Historique from '../screens/historique-screen';
import InscriptionScreen from '../screens/inscription-screen';
import ItineraireScreen from '../screens/itineraire-screen';
import MapPlaceProximityScreen from '../screens/map-place-proximity-screen';
import OnboardingScreen from '../screens/onboarding-screen';
import TabButton from './tabbutton'; // Importez votre composant TabButton
import { palette } from '../theme/palette';
import { Icons } from '../theme/icons/icons';
import Prefernce from '../screens/preferences-screen';
import Preference from '../screens/preferences-screen';
import TabBottomNavigator from './maintab-navigator';
import LieuxRecommendes from '../components/lieuxrecommandés';
import ConnexionScreen from '../screens/connexion-screen';
import VerifyEmailScreen from '../screens/verify-email-screen';
import SuccessForgetPasswordScreen from '../screens/success-forget-password-screen';
import SuccessVerificationScreen from '../screens/success-verification-screen';
import CreateNewPasswordScreen from '../screens/create-new-password-screen';
import ModifierProfile from '../screens/modifier-profile-screen';
import Language from '../screens/language-section';
import NotificationSettingsPage from '../screens/notificationparam';
import DetailLieuPreferenceScreen from '../screens/detail-lieu-prefernce-screen';
import ChangerPasswordScreen from '../screens/changer-password-screen';

interface NavigationProps extends Partial<React.ComponentProps<typeof NavigationContainer>> {}

export const AppNavigator = ({ initialRoute }:any) => {


  const AppStack = createNativeStackNavigator();
  const navigationRef = createNavigationContainerRef();

 


  return (


    <NavigationContainer>
  <AppStack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
    {initialRoute === 'onboarding' ? (
      <React.Fragment>
        <AppStack.Screen name="onboarding" component={OnboardingScreen} />
        <AppStack.Screen name="inscription" component={InscriptionScreen} />
        <AppStack.Screen name="connexion" component={Connexion} />
      </React.Fragment>
    ) : initialRoute === 'tabbottom' ? (
      <React.Fragment>
        <AppStack.Screen name="tabbottom" component={TabBottomNavigator} />
        <AppStack.Screen name="inscription" component={InscriptionScreen} />
        <AppStack.Screen name="connexion" component={Connexion} />
        <AppStack.Screen name="preference" component={Preference} />
        <AppStack.Screen name="expos" component={ExpositionScreen} />
        <AppStack.Screen name="lieux" component={LieuxRecommendes} />
        <AppStack.Screen name="historique" component={Historique} />
        <AppStack.Screen name="Profil" component={Profil} />
        <AppStack.Screen name="detailsexpo" component={DetailsExpoScreen} />
        <AppStack.Screen name="player" component={DescPlayer} />
        <AppStack.Screen name="Home" component={HomeScreen}  />

        <AppStack.Screen name="verifyEmail" component={VerifyEmailScreen} />
        <AppStack.Screen name="successForgetPassword" component={SuccessForgetPasswordScreen} />
        <AppStack.Screen name="successVerification" component={SuccessVerificationScreen} />
        {/* <AppStack.Screen name="createNewPassword" component={CreateNewPasswordScreen} /> */}


        
        <AppStack.Screen name="detailsLieu" component={DetailsLieuScreen} />
         <AppStack.Screen name="language" component={Language} />
        <AppStack.Screen name="modifierProfile" component={ModifierProfile} />
        <AppStack.Screen name="mapPlaceProximity" component={MapPlaceProximityScreen} />
        <AppStack.Screen name="notificationparam" component={NotificationSettingsPage} />


        <AppStack.Screen name="detailLieuPreference" component={DetailLieuPreferenceScreen} />
        <AppStack.Screen name="itineraire" component={ItineraireScreen} />
        <AppStack.Screen name="createNewPassword" component={CreateNewPasswordScreen} />
        <AppStack.Screen name="changerPassword" component={ChangerPasswordScreen} />
        


      </React.Fragment>
    ) 
    : (
      <React.Fragment>
      <AppStack.Screen name="connexion" component={ConnexionScreen} />
      <AppStack.Screen name="inscription" component={InscriptionScreen} />
      <AppStack.Screen name="preference" component={Preference} />
      {/* <AppStack.Screen name="tabbottom" component={TabBottomNavigator} /> */}
      <AppStack.Screen name="verifyEmail" component={VerifyEmailScreen} />
        <AppStack.Screen name="successForgetPassword" component={SuccessForgetPasswordScreen} />
        <AppStack.Screen name="successVerification" component={SuccessVerificationScreen} />
        {/* <AppStack.Screen name="createNewPassword" component={CreateNewPasswordScreen} /> */}
        {/* <AppStack.Screen name="modifierProfile" component={ModifierProfile} /> */}
        {/* <AppStack.Screen name="changerPassword" component={ChangerPasswordScreen} /> */}
        
      </React.Fragment>

    )}
  </AppStack.Navigator>
</NavigationContainer>

  
  
  
    // <NavigationContainer ref={navigationRef} {...props}>
    //   <AppStack.Navigator initialRouteName="MainApp" screenOptions={{ headerShown: false }}>
    //     <AppStack.Screen name="MainApp" component={MainAppStack} />
    //     <AppStack.Screen name="onboarding" component={OnboardingScreen} />
    //     <AppStack.Screen name="inscription" component={InscriptionScreen} />
    //     <AppStack.Screen name="preference" component={Prefernce} />
    //     <AppStack.Screen name="connexion" component={Connexion} />
    //     <AppStack.Screen name="Home" component={HomeScreen}  />
    //     <AppStack.Screen name="detailsexpo" component={DetailsExpoScreen} />
    //     <AppStack.Screen name="historique" component={Historique} />
    //     <AppStack.Screen name="Profil" component={Profil} />
    //     <AppStack.Screen name="detailsLieu" component={DetailsLieuScreen} />
    //     <AppStack.Screen name="player" component={DescPlayer} />
    //     <AppStack.Screen name="mapPlaceProximity" component={MapPlaceProximityScreen} />
    //     <AppStack.Screen name="lieuxrecomm" component={LieuxRecommendes} />
    //     <AppStack.Screen name="itineraire" component={ItineraireScreen} />
    //   </AppStack.Navigator>
    //   <Toast />
    // </NavigationContainer>
  );
};


AppNavigator.displayName = 'AppNavigator';

const styles = StyleSheet.create({
  tabBar: {
    height: "10%",
    position: 'absolute',
    
   
    justifyContent: 'center',
    alignItems: 'center',
  },
});
