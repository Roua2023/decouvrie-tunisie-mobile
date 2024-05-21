import { useNavigation } from '@react-navigation/native';
import React, { FC, useState } from 'react';
import { 
  Image,  
  SafeAreaView, 
  Text, 
  TouchableOpacity, 
  View ,
  TextInput ,
  KeyboardAvoidingView,
  ScrollView,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { BlurView } from "@react-native-community/blur";
import { Formik } from "formik";
import * as Yup from "yup";
import Toast from "react-native-toast-message";
import { palette } from '../../theme/palette';
import { useDispatch } from 'react-redux';
import { screenHeight, screenWidth, styles } from './inscription-screen.style';
import { avatars } from '../../utils/avatars';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const InscriptionScreen: FC = () => {
  const navigation = useNavigation<any>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [avatar, setAvatar] = useState(avatars[0]?.image.asset.url);
  const [isAvatarMenu, setIsAvatarMenu] = useState(false);
  const [visiteurData, setVisiteurData] = useState({});
  const dispatch = useDispatch<any>();
  const [isLoading, setIsLoading] = useState(false);

  const handleAvatar = (item: any) => {
    setAvatar(item?.image.asset.url);
    setIsAvatarMenu(false);
  };

  function togglePasswordVisibility() {
    setPasswordVisible((prevVisible) => !prevVisible);
  }

  function goToForgotPassword() {
    try {
      navigation.navigate("connexion");
    } catch (error) {
      console.log(error);
    }
  }

  function goBackToLogin() {
    try {
      navigation.goBack();
      console.log("You wanna go back for sure?");
    } catch (error) {
      console.log(error);
    }
  }

  // Form validation schema using Yup
  const validationSchema = Yup.object().shape({
    nom: Yup.string().required("Nom est obligatoire"),
    prenom: Yup.string().required("Prenom est obligatoire"),
    email: Yup.string().email("Invalid email").required("Email est obligatoire"),
    password: Yup.string().required("Mot de passe est obligatoire"),
    confirmpass: Yup.string()
      .oneOf([Yup.ref('password')], 'Les mots de passe ne correspondent pas')
      .required('Confirmer le mot de passe est obligatoire'),
  });

  const handleSubmit = async (values: any) => {
    setVisiteurData({
      nom: values.nom, 
      prenom: values.prenom,
      imageProfile: avatar,
      email: values.email, 
      password: values.password 
    });
    console.log("here data from inscccc", visiteurData);
    navigation.navigate('preference', { data: visiteurData });
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-start' }}>
        <Image
          source={require("../../../assets/images/img22.jpg")}
          resizeMode="cover"
          style={{ width: screenWidth, height: 300 }}
        />
        {isAvatarMenu && (
          <View
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 10, borderRadius: 20 }}
          >
            <ScrollView>
              <BlurView
                style={{ width: screenWidth, height: screenHeight, paddingHorizontal: 4, paddingVertical: 16, flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-evenly" }}
                blurType="light"
                blurAmount={4}
              >
                {avatars?.map((item) => (
                  <TouchableOpacity
                    onPress={() => handleAvatar(item)}
                    key={item._id}
                    style={styles.avatarContainer}
                  >
                    <Image
                      source={{ uri: item?.image.asset.url }}
                      style={{ width: "100%", height: "100%" }}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                ))}
              </BlurView>
            </ScrollView>
          </View>
        )}

        <View style={styles.view}>
          <SafeAreaView>
            <View style={{ top: "1%", alignItems: 'center' }}>
              <Image 
                source={require("../../../assets/images/logo333.png")} 
                style={{ width: 60, height: 45 }}
                resizeMode="contain" 
              />
              <Text style={styles.titre}>Inscription</Text>
              <Text style={styles.soustitre}>
                Créer un compte et profiter d'une expérience interactive unique.
              </Text>
              <TouchableOpacity
                onPress={() => setIsAvatarMenu(true)}
                style={{ width: 80, height: 80, padding: 1, borderRadius: 40, borderWidth: 2, borderColor: 'primary', position: 'relative', marginVertical: -4, top: 13 }}
              >
                <Image
                  source={{ uri: avatar }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="contain"
                />
                <View style={{ width: 24, height: 24, backgroundColor: 'primary', borderRadius: 12, position: 'absolute', top: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}>
                  <MaterialIcons name="edit" size={18} color={"#fff"} />
                </View>
              </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
              style={{ top: "5%", justifyContent: "space-between" }}
            >
              <Formik
                initialValues={{ nom: "", prenom: "", email: "", password: "", confirmpass: "" }}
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
                  <>
                    <Text style={styles.labels}>Nom</Text>
                    <TextInput
                      autoCapitalize="none"
                      placeholderTextColor="#B8B8B8"
                      placeholder="Votre nom"
                      onChangeText={handleChange("nom")}
                      onBlur={() => {
                        handleBlur("nom");
                        setFieldTouched("nom");
                        setIsFormDirty(true);
                      }}
                      value={values.nom}
                      style={{
                        ...styles.inputs,
                        borderColor:
                          (touched.nom || isFormDirty) && errors.nom
                            ? palette.angry
                            : palette.darkGrey,
                      }}
                    />
                    {errors.nom && touched.nom && (
                      <Text style={{ color: palette.angry }}>{errors.nom}</Text>
                    )}

                    <Text style={styles.labels}>Prenom</Text>
                    <TextInput
                      autoCapitalize="none"
                      placeholderTextColor="#B8B8B8"
                      placeholder="Votre prenom"
                      onChangeText={handleChange("prenom")}
                      onBlur={() => {
                        handleBlur("prenom");
                        setFieldTouched("prenom");
                        setIsFormDirty(true);
                      }}
                      value={values.prenom}
                      style={{
                        ...styles.inputs,
                        borderColor:
                          (touched.prenom || isFormDirty) && errors.prenom
                            ? palette.angry
                            : palette.darkGrey,
                      }}
                    />
                    {errors.prenom && touched.prenom && (
                      <Text style={{ color: palette.angry }}>{errors.prenom}</Text>
                    )}

                    <Text style={styles.labels}>Email</Text>
                    <TextInput
                      autoCapitalize="none"
                      placeholderTextColor="#B8B8B8"
                      placeholder="Votre adresse mail"
                      onChangeText={handleChange("email")}
                      onBlur={() => {
                        handleBlur("email");
                        setFieldTouched("email");
                        setIsFormDirty(true);
                      }}
                      value={values.email}
                      style={{
                        ...styles.inputs,
                        borderColor:
                          (touched.email || isFormDirty) && errors.email
                            ? "red"
                            : palette.darkGrey,
                      }}
                    />
                    {errors.email && touched.email && (
                      <Text style={{ color: palette.angry }}>{errors.email}</Text>
                    )}

                    <Text style={styles.labels}>Mot de passe</Text>
                    <TextInput
                      autoCapitalize="none"
                      placeholderTextColor="#B8B8B8"
                      placeholder="Votre mot de passe"
                      secureTextEntry={!passwordVisible}
                      onChangeText={handleChange("password")}
                      onBlur={() => {
                        handleBlur("password");
                        setFieldTouched("password");
                        setIsFormDirty(true);
                      }}
                      value={values.password}
                      style={{
                        ...styles.inputs,
                        borderColor:
                          (touched.password || isFormDirty) && errors.password
                            ? palette.angry
                            : palette.darkGrey,
                      }}
                    />
                    {errors.password && touched.password && (
                      <Text style={{ color: palette.angry }}>{errors.password}</Text>
                    )}

                    <TouchableOpacity
                      style={styles.icon}
                      onPress={togglePasswordVisibility}
                    >
                      {/* <Ionicons
                        name={passwordVisible ? "eye" : "eye-off"}
                        size={25}
                        color="#636e72"
                      /> */}
                    </TouchableOpacity>

                    <Text style={styles.labels}>Confirmer mot de passe</Text>
                    <TextInput
                      autoCapitalize="none"
                      placeholderTextColor="#B8B8B8"
                      placeholder="Confirmez votre mot de passe"
                      secureTextEntry={!passwordVisible}
                      onChangeText={handleChange("confirmpass")}
                      onBlur={() => {
                        handleBlur("confirmpass");
                        setFieldTouched("confirmpass");
                        setIsFormDirty(true);
                      }}
                      value={values.confirmpass}
                      style={{
                        ...styles.inputs,
                        borderColor:
                          (touched.confirmpass || isFormDirty) && errors.confirmpass
                            ? palette.angry
                            : palette.darkGrey,
                      }}
                    />
                    {errors.confirmpass && touched.confirmpass && (
                      <Text style={{ color: palette.angry }}>{errors.confirmpass}</Text>
                    )}

                    <TouchableOpacity
                      style={styles.icon}
                      onPress={togglePasswordVisibility}
                    >
                      {/* <Ionicons
                        name={passwordVisible ? "eye" : "eye-off"}
                        size={25}
                        color="#636e72"
                      /> */}
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.submitButton,
                        {
                          backgroundColor:
                            values.email && values.password && values.nom && values.prenom && values.confirmpass && values.password === values.confirmpass ? palette.colorProject : "#ccc",
                        },
                      ]}
                      onPress={() => handleSubmit()}
                      disabled={!values.email || !values.password || !values.nom || !values.prenom || !values.confirmpass || values.password !== values.confirmpass }
                      activeOpacity={0.6}
                    >
                      {isLoading ? (
                        <View style={styles.root}>
                          <StatusBar hidden />
                          <ActivityIndicator animating={true} size="large" color="white" />
                          <Text>connexion...</Text>
                        </View>
                      ) : (
                        <Text style={styles.textButton}>
                          Créer
                        </Text>
                      )}
                    </TouchableOpacity>
                  </>
                )}
              </Formik>
            </KeyboardAvoidingView>

            <View style={{ bottom: "-8%" }}>
              <TouchableOpacity
                style={{ backgroundColor: "white", alignSelf: "center" }}
                activeOpacity={0.6}
                onPress={goToForgotPassword}
              >
                <Text style={styles.link}>
                 Vous Avez déjà un compte? <Text style={{ color: palette.colorProject }}> Connexion</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </View>
    </ScrollView>
  )
}

export default InscriptionScreen;
