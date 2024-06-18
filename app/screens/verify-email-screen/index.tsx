import React, { FC, useEffect, useState } from 'react'
import { 
StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Alert, 
} from 'react-native'
import {screenWidth, styles} from './verify-email-screen.style';
import { palette } from '../../theme/palette';
import Toast from "react-native-toast-message";
import { useNavigation, useRoute } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
  } from "react-native-confirmation-code-field";

import { handleEnvoyerOtp, handleVerifierOtp } from '../../redux/slices/auth.slice';
import { useDispatch } from '../../redux/store';

const initialCode = '';

const VerifyEmailScreen: FC = ( ) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const route = useRoute();
  const {email}:any = route.params;
  console.log('route2222',email);
//   const otp = route?.params?.otp || navigation?.getParam("otp");
  // console.log('otp: ',otp + " email: ",email)
//   const {sendRandomNumber, verifOtp } = useContext(AuthContext);
  // const email = 'visit26@gmail.com'
  const [code, setCode] = useState('');

//   useEffect(() => { 
//       setCode(otp);
//   }, [otp]);

  const resetCode = () => {
    setCode(initialCode);
  };
 

  // Navigate to login if have an account
  function goToSignUp() {
    try {
      navigation.goBack();
    } catch (error) {
      console.log(error);
    }
  }

  // Check if the entered code is '0000'
  async function handleContinue() {
    try {
      // resetCode();
      // Log email pressed
      console.log("Email pressed");
      const result = await dispatch(handleVerifierOtp({ otp: code, email: email })); // Utilisez correctement la thunk avec dispatch
      if(result && result.payload) { // Vérifiez si la réponse et le payload sont définis
        console.log("Email pressed");

        Toast.show({
          type: "success",
          text1: "Success",
          text2: `Le code est vérifié avec succès.`,
        });
        // Navigate to the next screen or perform other actions
        navigation.navigate("createNewPassword",  { email: email});

      } else {
        Toast.show({
          type: "error",
          text1: "Access Denied",
          text2: `Le code est incorrect.`,
        });
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    }
  
  }


  const handleResendPress = async () => {
    try {
      // resetCode();
      // Log email pressed
      console.log("Email pressed");
      const result = await dispatch(handleEnvoyerOtp(email));
      if(result && result.payload) { // Vérifiez si la réponse et le payload sont définis
        Toast.show({
          type: "Code de vérification",
          text1: "code envoyé avec success",
        });
      
        // Alert.alert('Code de vérification', 'code envoyé avec success');
        console.log('resultat', result);

      } else {
        Alert.alert('Erreur', 'pas de reponse');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    }
  };
 
    return (
        <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.iconsContainer}>
          <TouchableOpacity
            style={{ width: "90%",marginRight:15 }}
            activeOpacity={0.6}
            onPress={() => navigation.goBack()}     >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <AntDesign
                    name="arrowleft"
                    size={35}
                    style={{ left:0,top:15,color: 'black', marginRight:15 }}
                />
                <Text style={{ top:15, marginLeft: 10, color: 'black',fontSize:18,fontWeight:'bold' }}>Vérfier Email</Text>
            </View>
          </TouchableOpacity>
        </View>
       
  
        <View style={styles.content}>
          <Text style={styles.title}>Email de vérification</Text>
          <Text style={styles.subtitle}>
          Veuillez entrer le code que nous vous avons envoyé par e-mail
          </Text>
          <Text style={styles.email}>{email || 'Email non fourni'}</Text>
  
          {/* Code Input */}
          <View style={styles.codeInputContainer}>
          <CodeField
              ref={useBlurOnFulfill({ value: code, cellCount: 5 })}
              {...useClearByFocusCell({ value: code, setValue: setCode })}
              value={code}
              onChangeText={setCode}   
              cellCount={5}
              rootStyle={styles.codeFieldRoot}
              keyboardType="numeric"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <View
                  key={index}
                  style={[
                    styles.cell,
                    { borderColor: isFocused ? palette.colorProject : "#00000030" },
                  ]}
                >
                  <Text style={styles.cellText}>
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                </View>
              )}
            />
  
          </View>
        </View>
  
        <View style={{ alignSelf: "center", top: "13%" }}>
          <TouchableOpacity
            style={{ backgroundColor: "white" }}
            activeOpacity={0.6}
            onPress={handleResendPress}
          >
            <Text style={{ fontSize: 15, color: "#A6A6A6", fontWeight: "600" }}>
            Si vous n’avez pas reçu de code ? {" "}
              <Text style={{ color: palette.colorProject }}>Renvoyer</Text>
            </Text>
          </TouchableOpacity>
        </View>
  
        <View style={{ top: "15%",     height: "35%", }}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.6}
            onPress={handleContinue} // Handle Continue button press
          >
            <Text style={styles.textButton}>
                Continue
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  
}

export default VerifyEmailScreen;