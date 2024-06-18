import React, { FC, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as yup from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { handleEnvoyerOtp, handleLogin } from '../../redux/slices/auth.slice';
import { screenWidth, styles } from './connexion-screen.style';
import { palette } from '../../theme/palette';
import { useDispatch, useSelector } from '../../redux/store';
import Entypo from 'react-native-vector-icons/Entypo';
import { getUserById } from '../../redux/slices/profil.slice';

const Connexion: FC = ({ navigation }:any) => {
  const dispatch = useDispatch();
  //const navigation = useNavigation<any>();
  const [isLoading, setIsLoading] = useState(false);
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFormDirty, setIsFormDirty] = useState(false);
  const isLoading2 = useSelector((state) => state.auth.isLoading);


  // const user =  useSelector<any>((state) => state.profil.user);; 
  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    try {
      console.log("email et password", values.email, values.password);
      const response = await dispatch(handleLogin({ email: values.email, password: values.password }));
      console.log("from handle login", response);
      if (response && response.payload.msg == "Connecté") { 
        const userID = response.payload.id;
        console.log("id",userID);
        const result=await dispatch(getUserById(userID)); 
         

        console.log("heyyy user",result.payload);
        
        if (result && result.payload.role === "VISITEUR") {
         

          await AsyncStorage.setItem("visiteur", JSON.stringify(response.payload)); 


          await AsyncStorage.setItem("isLoggedIn","true"); 

          const storedvar = await AsyncStorage.getItem("isLoggedIn");

          console.log(" var apres connexion  dans storage ", storedvar);



          const storedUserID = await AsyncStorage.getItem("visiteur");

          console.log(" visiteur dans storage ", storedUserID);
          setIsLoading(false);
          navigation.navigate("tabbottom");
        } else {
          setIsLoading(false);

          Alert.alert('Erreur', 'L\'utilisateur n\'a pas le rôle VISITEUR');
        }
      } else {
        setIsLoading(false);

        Alert.alert('Erreur', 'Mot de passe incorrecte');
      }
    } catch (error) {
      setIsLoading(false);

      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    }
  };
  
  const handleForgetPassword = async (email:any) => {
    try {
      console.log("email", email);
      const response = await dispatch(handleEnvoyerOtp(email));
      console.log("from handle otp", response);
      if(response && response.payload) { // Vérifiez si la réponse et le payload sont définis

        Alert.alert('Code de vérification', 'code envoyé avec success');
        navigation.navigate("verifyEmail",{ email: email });

      } else {
        Alert.alert('Erreur', 'pas de reponse');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    }
  };
  const validationSchema = yup.object().shape({
    email: yup.string().email('Email invalide').required('Email est requis'),
    password: yup.string().required('Mot de passe est requis'),
  });

  const [passwordVisible, setPasswordVisible] = useState(false);

  function togglePasswordVisibility() {
    setPasswordVisible((prevVisible) => !prevVisible);
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-start' }}>
      <Image
        source={require("../../../assets/images/login22.jpg")}
        resizeMode="cover"
        style={{ width: screenWidth, height: 300 }}
      />

<Formik
 initialValues={{ email: '', password: '' }}
 onSubmit={handleSubmit}
 validationSchema={validationSchema}
>
  {({
     handleChange,
     handleBlur,
     handleSubmit,
     values,
     errors,
     touched,
     setFieldTouched,
   }) => (
    <View 
    style={{ width: '100%', height: '90%', backgroundColor: 'white', borderTopLeftRadius: 90,
     marginTop: -120, alignItems: 'center', paddingTop: 6, paddingHorizontal: 6, paddingBottom: 6
     , flexDirection: 'column', justifyContent: 'flex-start' }}>
      <Image source={require("../../../assets/images/logo333.png")} style={{ width: 75, height: 75,top:10 }} 
      resizeMode="contain" />
      <Text style={{ paddingVertical: 2,color:"black",  fontSize: 24, fontWeight: 'bold' ,top:15}}>
        Bienvenue chez Décoverie Tunisie!  👋</Text>

      <View style={{ width: '100%', alignItems: 'center', justifyContent: 'center' ,top:34}}>
        <View style={{ borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 8 }}>
          
          
        <TouchableOpacity>
              <Entypo
                name='email'
                size={20}
                color={"#6c6d83"}
              />
            </TouchableOpacity>
          <TextInput
            style={{ flex: 1, fontSize: 16,  fontWeight: 'bold', marginTop: -2 ,
            borderColor:
            (touched.email || isFormDirty) && errors.email
              ? palette.angry
              : palette.darkGrey,
      
            }}
            placeholder="  Email"
            autoCapitalize="none"
            value={values.email}
            onChangeText={handleChange('email')}
            onBlur={() => {
              handleBlur('email');
              setFieldTouched('email');
            }}
          />
        </View>
        {touched.email && errors.email && <Text style={{
                  color:  palette.colorProjet1}}>{errors.email}</Text>}

        <View style={{ borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 8 }}>
        
        <Entypo
                name='lock'
                size={20}
                color={"#6c6d83"}
              />
        
        
          <TextInput
            style={{ flex: 1, fontSize: 16, color: 'black', fontWeight: 'bold', marginTop: -2,

          
              borderColor:
                (touched.password || isFormDirty) && errors.password
                  ? palette.angry
                  : 'red',
          
             }}
            placeholder="  Mot de passe"
            autoCapitalize="none"
            secureTextEntry={!passwordVisible}
            value={values.password}
            onChangeText={handleChange('password')}
            onBlur={() => {
              handleBlur('password');
              setFieldTouched('password');
            }}
            
          />
          <TouchableOpacity onPress={togglePasswordVisibility}>
              <Entypo
                name={passwordVisible ? "eye"  :  "eye-with-line"}
                size={30}
                color={"#6c6d83"}
              />
            </TouchableOpacity>
        </View>
        {touched.password && errors.password && <Text  style={{
                  color:  palette.colorProjet1}} >{errors.password}</Text>}





<TouchableOpacity
onPress={()=>handleForgetPassword(values.email)}

 style={{
                backgroundColor: "white",
                bottom: "1%",
                width: "30%",
                left: "-34%",
              }}>
  {isLoading2 ? (
    <Text
      style={{
        color: palette.colorProject,
        fontSize: 16,
        width: "180%",
        fontWeight: "500",
      }}
    >
      Mot de Passe oublié?
    </Text>
  ) : (
    <Text
      style={{
        color: isLoading || !values.email ? palette.grey : palette.lightOrange,
        fontSize: 16,
        width: "180%",
        fontWeight: "500",
      }}
    >
      Mot de Passe oublié?
    </Text>
  )}
</TouchableOpacity>


        {/* <TouchableOpacity
          onPress={()=>handleSubmit()}
          disabled={!values.email || !values.password}
          style={{ width: '80%', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, backgroundColor: palette.colorProject, marginTop: "20%", alignItems: 'center', justifyContent: 'center' }}
        >
          {isLoading ? (
            <ActivityIndicator color="white" size="large" />
          ) : (
            <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>Connecter</Text>
          )}
        </TouchableOpacity> */}



        <TouchableOpacity
         onPress={()=>handleSubmit()}
                  style={[
                    styles.submitButton,
                    {
                      backgroundColor:
                        values.email && values.password  ? palette.colorProject : "#ccc",
                    },
                  ]}
                
                  
                  disabled={!values.email || !values.password || isLoading} // Désactiver le bouton si isLoading est true
                  activeOpacity={0.6}
                >
                    {isLoading ? (
                       <ActivityIndicator size="small" color="#FFF" />
                      
                            
                    ) : ( 
                      <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>Connecter</Text>
                    )} 
                  
                </TouchableOpacity>

        <View style={{ width: '100%', paddingVertical: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 16 }}>Vous n'avez pas un compte?</Text>
          <TouchableOpacity
          onPressIn={()=>navigation.navigate('inscription')}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', left: 4,color:palette.colorProject }}>S'inscrire</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )}
</Formik>

    </View>
  );
}

export default Connexion;


{/* <TouchableOpacity
style={{
  
  // bottom: "1%",
  width: "30%",
  left: "-33%",
  top:10,
 
}}


activeOpacity={0.6}
>
<Text
  style={{
    color:  palette.colorProject,
  //   color: "#54408C",
    fontSize: 16,
    width: "180%",
    fontWeight: "500",
  }}
>
  Mot de Passe oublié?
</Text>
</TouchableOpacity> */}