import React, { FC, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { handleLogin } from '../../redux/slices/auth.slice';
import { screenWidth, styles } from './connexion-screen.style';
import { palette } from '../../theme/palette';
import { useSelector } from '../../redux/store';
import Entypo from 'react-native-vector-icons/Entypo';
import { getUserById } from '../../redux/slices/profil.slice';

const Connexion: FC = ({ navigation }:any) => {
  const dispatch = useDispatch<any>();
  //const navigation = useNavigation<any>();
  const [isLoading, setIsLoading] = useState(false);
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFormDirty, setIsFormDirty] = useState(false);

  // const user =  useSelector<any>((state) => state.profil.user);; 
  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    try {
      console.log("email et password", values.email, values.password);
      const response = await dispatch(handleLogin({ email: values.email, password: values.password }));
      console.log("from handle login", response);
      if (response && response.payload.msg == "Logged In") { 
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
        source={require("../../../assets/images/img22.jpg")}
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
     marginTop: -100, alignItems: 'center', paddingTop: 6, paddingHorizontal: 6, paddingBottom: 6
     , flexDirection: 'column', justifyContent: 'flex-start' }}>
      <Image source={require("../../../assets/images/logo333.png")} style={{ width: 75, height: 75,top:10 }} 
      resizeMode="contain" />
      <Text style={{ paddingVertical: 2,color:"black",  fontSize: 24, fontWeight: 'bold' ,top:15}}>
        Bienvenue chez Décoverie Tunisia!  👋</Text>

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
        {touched.email && errors.email && <Text>{errors.email}</Text>}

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
        {touched.password && errors.password && <Text>{errors.password}</Text>}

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
            <Text style={{ fontSize: 16, fontWeight: 'bold', left: 4 }}>S'inscrire</Text>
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
