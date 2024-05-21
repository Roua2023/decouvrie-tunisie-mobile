import React from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { styles, screenWidth } from './profil-screen.style'; // Importez les styles et les dimensions de l'écran
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import CustomTabBar from '../../navigation/maintab-navigator';
import Header from '../../components/header';
import { useDispatch } from '../../redux/store';
import { logout } from '../../redux/slices/auth.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profil = () => {

  const navigation = useNavigation<any>();

  const dispatch = useDispatch();


  
  const handleLogout = async () => {
    // Appel de l'action de déconnexion
    const value =  await AsyncStorage.getItem("visiteur");

    console.log("visiteur connecté (storage)",JSON.stringify(value));

    await AsyncStorage.setItem("isLoggedIn","false"); 

    const storedvar = await AsyncStorage.getItem("isLoggedIn");



    await dispatch(logout());





    navigation.navigate('connexion');

    const value3 =  await AsyncStorage.getItem("isLoggedIn");

    console.log("isLoggedIn deconnecter  (storage) ",JSON.stringify(value3));
    
    const value2 =  await AsyncStorage.getItem("visiteur");

    console.log("visiteur deconnecter  (storage) ",JSON.stringify(value2));

    
 
        
    //
  };
  return (
    <View style={{ flex: 1 }}>

      <Header />
     
        <SafeAreaView style={styles.container}>
      <View style={styles.iconsContainer}>
        {/* <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="chevron-left" size={32} color={"#555"} />
        </TouchableOpacity> */}
      </View>

      <View style={styles.profileContainer}>
        <View style={styles.profileImageContainer}>
          <Image
            source={require('../../../assets/images/prf.png')}
            style={styles.profileImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.fullName}>
          user
        {/* {user?.fullName} */}
          </Text>
        <Text style={styles.email}>
          user
          {/* {user?.providerData.email} */}
          </Text>
      </View>

      <View style={styles.settingsTable}>
        <TouchableOpacity style={styles.settingsItem}>
          <Text style={styles.settingsLabel}>Préférences linguistiques</Text>
          <Entypo name="chevron-right" size={24} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingsItem}>
          <Text style={styles.settingsLabel}>Préférences culturelles</Text>
          <Entypo name="chevron-right" size={24} color="#555" />
        </TouchableOpacity>


        <TouchableOpacity style={styles.settingsItem}>
          <Text style={styles.settingsLabel}>Modifier profil</Text>
          <Entypo name="chevron-right" size={24} color="#555" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingsItem}>
          <Text style={styles.settingsLabel}>Changer mot de passe</Text>
          <Entypo name="chevron-right" size={24} color="#555" />
        </TouchableOpacity>

      
        

      </View>
     
      <TouchableOpacity 
 onPress={ handleLogout}
      style={styles.logoutButton}>
        <Text style={styles.logoutButtonText}>Déconnecter</Text>
      </TouchableOpacity>

    </SafeAreaView>
 
      </View>
      

    
  );
};

export default Profil;
