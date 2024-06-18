import { useNavigation } from '@react-navigation/native';
import React, { FC } from 'react';
import {styles} from './succes-verification-screen.style';
import { palette } from '../../theme/palette';
import { 
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native'

const SuccessVerificationScreen: FC = () => {
  const navigation = useNavigation<any>();
 // Finally made it to the get startd page... 🎉😾
 function getStartedPages() {
  try {
    console.log("Wait a sec please!");
    navigation.navigate("connexion");
  } catch (error) {
    console.log(error);
  }
}
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View>
        <Image
          source={require("../../../assets/success/successimage.png")}
          style={styles.image}
        />
      </View>
      <View style={{ top: "7.5%" }}>
        <Text style={styles.titre}>
        Félicitations!
        </Text>
        <Text style={styles.message}>
        Votre compte a été créé avec succès. 
        Nous sommes ravis de vous accueillir dans Décoverie Tunisie. 
        Profitez pleinement de tous les services et fonctionnalités que nous offrons.        
        </Text>
      </View>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.6}
        onPress={getStartedPages} // Handle Continue button press
      >
        <Text style={styles.textButton}>
          Commencer
        </Text>
      </TouchableOpacity>
      </SafeAreaView>
    )
}

export default SuccessVerificationScreen;