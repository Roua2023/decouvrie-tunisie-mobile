import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity, Text } from 'react-native';
import { styles, screenWidth } from './header.style'; // Importez les styles et les dimensions de l'écran
import { useNavigation } from '@react-navigation/native';
import { palette } from '../../theme/palette';
import { translate } from '../../i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dispatch } from '../../redux/store';
import { getUserById } from '../../redux/slices/profil.slice';

const Header = () => {

    const navigation = useNavigation<any>();
    const [visiteur, setVisiteur] = useState<any>();

   
  useEffect(() => {
    const recupererProfilVisiteur = async () => {
      try {
        const value = await AsyncStorage.getItem('visiteur');
        if (value) {
          const visiteurData = JSON.parse(value);
          const result = await dispatch(getUserById(visiteurData.id));
          if (result.payload) {
            setVisiteur(result.payload);
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    // Appeler la fonction de récupération du profil visiteur
    recupererProfilVisiteur();
  }, [dispatch]);
  
  return (
    <View style={styles.container}>


        <View style={styles.logocontainer}>
        <Image source={require('../../../assets/images/logo333.png')} style={styles.logo} resizeMode="contain" />
      <Text style={{ fontWeight:"600", textShadowColor:palette.colorProjet1,
        color:palette.black,
        fontSize:20,
        marginTop:"10%",
        }}>{translate('appName')}</Text>
        </View>
     
      <TouchableOpacity
        onPress={() => navigation.navigate("Profil")}
        style={styles.profileContainer}
      >
        <Image
         
          source={{uri: visiteur?.imageProfile}}
          style={styles.profileImage}
          resizeMode="cover"
        />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
