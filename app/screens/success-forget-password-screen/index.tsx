import React, { FC } from 'react';
import { useNavigation } from "@react-navigation/native";
import { 
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
 } from 'react-native';
import { styles } from './succrss-forget-password-screen.style';

const SuccessForgetPasswordScreen: FC = () => {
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
        Mot de passe modifié!
        </Text>
        <Text
          style={styles.message}
        >
Votre mot de passe a été changé avec succès. Vous pouvez maintenant vous connecter en utilisant votre nouveau mot de passe.        </Text>
      </View>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.6}
        onPress={getStartedPages} // Handle Continue button press
      >
        <Text style={styles.textButton}>
          Connexion
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
    )
}

export default SuccessForgetPasswordScreen;
