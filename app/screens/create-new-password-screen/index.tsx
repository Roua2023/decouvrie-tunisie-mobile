import React, { FC, useState } from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { Formik } from "formik";
import * as Yup from "yup";
import Toast from "react-native-toast-message";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {styles} from './create-new-password-screen.style';
import { palette } from '../../theme/palette';
import { 
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
    KeyboardAvoidingView,
    TextInput,
    Image,
 } from 'react-native';
import { useDispatch } from 'react-redux';
import { handleForgetPassword } from '../../redux/slices/auth.slice';

 const CreateNewPasswordScreen: FC = (  ) => {
  const dispatch = useDispatch<any>();

  const navigation = useNavigation<any>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const route = useRoute();
  const {email}:any = route.params;
  console.log('route',email);

    // const email ='chayrrou.mariem@gmail.com'
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

//   const { changePassword } = useContext(AuthContext);

  // Toggle password visibility
  function togglePasswordVisibility() {
    setPasswordVisible((prevVisible) => !prevVisible);
  }

   // Toggle confirm password visibility
   function toggleConfirmPasswordVisibility() {
    setConfirmPasswordVisible((prevVisible) => !prevVisible);
  }


  // Form validation schema using Yup
  const validationSchema = Yup.object().shape({
    newPassword: Yup.string().required("Mot de passe est obligatoire"),
    confirmPassword: Yup.string().required("Confirme mot de passe est obligatoire"),
  });




  // Handle form submission
  const handleSubmit = async (values: { newPassword: string; confirmPassword: string }) => {
    const { newPassword, confirmPassword } = values;

    setIsFormDirty(false);

    try {
      const result = await dispatch(handleForgetPassword({email: email, newPassword:newPassword,confirmPassword:confirmPassword }));
      console.log(result)
      if (result && result.payload) {
        Toast.show({
          type: "success",
          text1: result.payload.message,
          // text2Style: { textAlign: "left" },
        });
        // Handle navigation or other actions on success
        navigation.navigate('successForgetPassword');

      } else {
        Toast.show({
          type: "error",
          text1: result.payload.message,
          text2: `hhh`,
        });
      }
    } catch (error) {
      console.log(error);
      // Display error message to the user
      Toast.show({
        type: "error",
        text1: "Password Failed",
        text2: "Please check your credentials and try again",
      });
    }
  };
  


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
        {/* Header */}
        <View>
          <TouchableOpacity
            style={{ width: "10%", left: "5%", top: "100%" }}
            activeOpacity={0.6}
            onPress={() => navigation.goBack()}      >
            <AntDesign
              name="arrowleft"
              size={35}
              style={{ left: "10%", top: "0%" }}
            />
          </TouchableOpacity>
        </View>
        {/* Part of the Header welcome texts etc.. */}
        <View style={{ top: "7.5%" }}>
          <Text
            style={{
              color: "black",
              fontWeight: "bold",
              fontSize: 25,
              left: "9%",
            }}
          >
            Modifier votre mot de passe
          </Text>
          <Text
            style={{
              color: "#A6A6A6",
              fontWeight: "500",
              fontSize: 17,
              left: "2.5%",
              top: "20%",
              textAlign:"center"
            }}
          >
           Nouveau mot de passe
          </Text>
        </View>
        {/* Content for textinputs */}
        <KeyboardAvoidingView
          style={{ top: "15%", left: "7.5%", justifyContent: "space-between" }}
        >
          {/* Use Formik to manage form state and validation */}
          <Formik
            initialValues={{ newPassword: "", confirmPassword: "" }}
            onSubmit={handleSubmit} // Pass handleSubmit here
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
              <>
                <Text style={styles.label}>
                Mot de passe
                </Text>
                <TextInput
                  autoCapitalize="none"
                  placeholderTextColor="#B8B8B8"
                  placeholder="Nouveau mot de passe"
                  secureTextEntry={!passwordVisible}
                  onChangeText={handleChange("newPassword")}
                  onBlur={() => {
                    handleBlur("newPassword");
                    setFieldTouched("newPassword");
                    setIsFormDirty(true);
                  }}
                  value={values.newPassword}
                  style={{
                    backgroundColor: "#FAFAFA",
                    width: "83%",
                    height: "13%",
                    bottom: "0%",
                    borderRadius: 10,
                    paddingLeft: 10,
                    borderColor:
                      (touched.newPassword || isFormDirty) && errors.newPassword
                      ? palette.angry
                      : palette.lightDark,
                    borderWidth: 0.5,
                    color:'black'
                  }}
                />
                 <TouchableOpacity
                  style={{ bottom: "15%", alignSelf: "flex-end", right: "22.5%" }}
                  onPress={togglePasswordVisibility}
                >
                  <Ionicons
                    name={passwordVisible ? "eye" : "eye-off"}
                    size={28}
                    color="#636e72"
                  />
                </TouchableOpacity>
    
                <Text style={styles.label2}>
                  Confirme mot de passe
                </Text>
                <TextInput
                  autoCapitalize="none"
                  placeholderTextColor="#B8B8B8"
                  placeholder="Confirme le nouveau mot de passe "
                  secureTextEntry={!confirmPasswordVisible}
                  onChangeText={handleChange("confirmPassword")}
                  onBlur={() => {
                    handleBlur("confirmPassword");
                    setFieldTouched("confirmPassword");
                    setIsFormDirty(true);
                  }}
                  value={values.confirmPassword}
                  style={{
                    ...styles.inputs,
                    borderColor:
                      (touched.confirmPassword || isFormDirty) && errors.confirmPassword
                        ? palette.angry
                        : palette.lightDark,
                    color:'black'
                  }}
                />
    
                <TouchableOpacity
                  style={{ bottom: "27%", alignSelf: "flex-end", right: "22.5%" }}
                  onPress={toggleConfirmPasswordVisibility}
                >
                  <Ionicons
                    name={confirmPasswordVisible ? "eye" : "eye-off"}
                    size={28}
                    color="#636e72"
                  />
                </TouchableOpacity>
    
               
    
                {/* Responsive button to submit the form */}
                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    {
                      backgroundColor:
                        values.newPassword && values.confirmPassword ?palette.colorProject :  "#ccc" ,
                    },
                  ]}
                  onPress={handleSubmit as any} 
                  disabled={!values.newPassword || !values.confirmPassword}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: 19,
                      fontWeight: "600",
                      textAlign: "center",
                      top: "25%",
                    }}
                  >
                    Changer
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </Formik>
        </KeyboardAvoidingView>
        {/* Other methods for Sign In */}
        <View>
          {/* <TouchableOpacity
            style={{ backgroundColor: "white", alignSelf: "center" }}
            activeOpacity={0.6}
            onPress={goToSignUpPage}
          >
            <Text style={{ fontSize: 17, color: "#A6A6A6", fontWeight: "600" }}>
              Don't have an account?{" "}
              <Text style={{ color: "#54408C" }}>Sign Up</Text>
            </Text>
          </TouchableOpacity> */}
        </View>
       
      
      </SafeAreaView>
    )
  
}

export default CreateNewPasswordScreen;