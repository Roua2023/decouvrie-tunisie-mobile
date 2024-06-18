import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { styles, screenWidth } from './profil-screen.style';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import CustomTabBar from '../../navigation/maintab-navigator';
import Header from '../../components/header';
import { useDispatch } from '../../redux/store';
import { logout } from '../../redux/slices/auth.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NotificationSettingsPage from '../notificationparam';
import { getUserById } from '../../redux/slices/profil.slice';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Profil = () => {
  const navigation = useNavigation<any>();
  const [visiteur, setVisiteur] = useState<any>();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchVisiteur = async () => {
      try {
        const value = await AsyncStorage.getItem("visiteur");
        if (value) {
          const visiteurData = JSON.parse(value);
          const result = await dispatch(getUserById(visiteurData.id));
          if (result.payload) {
            setVisiteur(result.payload);


            
            console.log(result.payload);
            
          }
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchVisiteur();
  }, [dispatch]);

  function goToLanguage() {
    try {
      navigation.navigate("language");
    } catch (error) {
      console.log(error);
    }
  }

  function goTo() {
    try {
      navigation.navigate("Home");
    } catch (error) {
      console.log(error);
    }
  }

  function goToModifierProfil() {
    try {
      navigation.navigate("modifierProfile");
    } catch (error) {
      console.log(error);
    }
  }

  function goToNotifs() {
    try {
      navigation.navigate("notificationparam");
    } catch (error) {
      console.log(error);
    }
  }

  async function goToChangerPassword() {
    try {
      const value = await AsyncStorage.getItem("visiteur");
      if (value) {
        const visiteurData = JSON.parse(value);
        const result = await dispatch(getUserById(visiteurData.id));
        if (result.payload) {
          setVisiteur(result.payload);
          navigation.navigate("changerPassword", { email: result.payload.email });
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleLogout = async () => {
    try {
      await AsyncStorage.setItem("isLoggedIn", "false");
      await dispatch(logout());
      navigation.navigate('connexion');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ flex: 1 }}>

<TouchableOpacity
                    style={{ width: "90%", top: "1%", marginRight: 15 }}
                    activeOpacity={0.6}
                    onPress={() => navigation.goBack()}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <AntDesign
                            name="arrowleft"
                            size={35}
                            style={{ left: 15, top: 15, color: 'black', marginRight: 15 }}
                        />
                        <Text style={{ top: 15, marginLeft: 25, color: 'black', fontSize: 18, fontWeight: 'bold' }}>Profil</Text>
                    </View>
                </TouchableOpacity>
      <SafeAreaView style={styles.container}>
        <View style={styles.iconsContainer}></View>

        <View style={styles.profileContainer}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{uri: visiteur?.imageProfile}}
              style={styles.profileImage}
              resizeMode="contain"
            />
          </View>
          {visiteur ? (
            <>
              <Text style={styles.fullName}>{ visiteur.prenom} {visiteur.nom} </Text>
              <Text style={styles.email}>{visiteur.email}</Text>
            </>
          ) : (
            <>
              <Text style={styles.fullName}>visiteur19</Text>
              <Text style={styles.email}>vs19</Text>
            </>
          )}
        </View>

        <View style={styles.settingsTable}>
          <TouchableOpacity style={styles.settingsItem} onPress={goToLanguage}>
            <Text style={styles.settingsLabel}>Préférences linguistiques</Text>
            <Entypo name="chevron-right" size={24} color="#555" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingsItem}>
            <Text style={styles.settingsLabel}>Notifications</Text>
            <NotificationSettingsPage />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingsItem} onPress={goToModifierProfil}>
            <Text style={styles.settingsLabel}>Modifier profil</Text>
            <Entypo name="chevron-right" size={24} color="#555" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingsItem} onPress={goToChangerPassword}>
            <Text style={styles.settingsLabel}>Changer mot de passe</Text>
            <Entypo name="chevron-right" size={24} color="#555" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Déconnecter</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default Profil;
