import React, { FC, useState } from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { Formik } from "formik";
import * as Yup from "yup";
import Toast from "react-native-toast-message";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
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
    Alert,
} from 'react-native';
import { styles } from './changer-password-screen.style';
import { useDispatch } from 'react-redux';
import { handleChangerPassword } from '../../redux/slices/profil.slice';

const ChangerPasswordScreen: FC = () => {
    const dispatch = useDispatch<any>();
    const navigation = useNavigation<any>();
    const [isFormDirty, setIsFormDirty] = useState(false);
    // const email = 'mariem@gmail.com';
    const route = useRoute();
  const {email}:any = route.params;
  console.log("emaillllllll",email);
  
    const [ancienPasswordVisible, setAncienPasswordVisible] = useState(false);
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);


    // Toggle password visibility
    function toggleAncienPasswordVisibility() {
        setAncienPasswordVisible((prevVisible) => !prevVisible);
    }
    function toggleNewPasswordVisibility() {
        setNewPasswordVisible((prevVisible) => !prevVisible);
    }
    function toggleConfirmPasswordVisibility() {
        setConfirmPasswordVisible((prevVisible) => !prevVisible);
    }

    // Form validation schema using Yup
    const validationSchema = Yup.object().shape({
        oldPassword: Yup.string().required("Ancien mot de passe est obligatoire"),
        newPassword: Yup.string().required("Nouveau mot de passe est obligatoire"),
        confirmPassword: Yup.string().required("Confirme mot de passe est obligatoire"),
    });

    // Handle form submission
    const handleSubmit = async (values: { oldPassword: string; newPassword: string; confirmPassword: string }, { resetForm }: any) => {
        const { oldPassword, newPassword, confirmPassword } = values;

        setIsFormDirty(false);

        try {
            const result = await dispatch(handleChangerPassword({
                email: email,
                oldPassword: oldPassword,
                newPassword: newPassword,
                confirmPassword: confirmPassword
            }));

            console.log(result);

            if (result.meta.requestStatus === 'fulfilled') {
                Alert.alert('Success', result.payload.message);
                resetForm();
                navigation.navigate('profil'); // Navigate to the profile screen
            } else if (result.meta.requestStatus === 'rejected') {
                const errorMessage = result.payload || "Please check your credentials and try again";
                Toast.show({
                    type: "error",
                    text1: "Password Failed",
                    text2: errorMessage,
                });
                Alert.alert('Password Failed', errorMessage);
            }
        } catch (error) {
            console.log(error);
            // Display error message to the user
            Toast.show({
                type: "error",
                text1: "Password Failed",
                text2: "An unexpected error occurred. Please try again later.",
            });
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            {/* Header */}
            <View>
                <TouchableOpacity
                    style={{ width: "90%", top: "30%", marginRight: 15 }}
                    activeOpacity={0.6}
                    onPress={() => navigation.goBack()}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <AntDesign
                            name="arrowleft"
                            size={35}
                            style={{ left: 15, top: 15, color: 'black', marginRight: 15 }}
                        />
                        <Text style={{ top: 15, marginLeft: 25, color: 'black', fontSize: 18, fontWeight: 'bold' }}>Changer Mot de Passe</Text>
                    </View>
                </TouchableOpacity>
            </View>
            {/* Part of the Header welcome texts etc.. */}
            <View style={{ top: "13.5%" }}>
                <Text
                    style={{
                        color: palette.colorProject,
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
                        textAlign: "center"
                    }}
                >
                    Changer mot de passe
                </Text>
            </View>
            {/* Content for textinputs */}
            <KeyboardAvoidingView
                style={{ top: "21%", left: "7.5%", justifyContent: "space-between" }}
            >
                {/* Use Formik to manage form state and validation */}
                <Formik
                    initialValues={{ oldPassword: "", newPassword: "", confirmPassword: "" }}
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
                        resetForm
                    }) => (
                        <>
                            <Text style={styles.label}>
                                Ancien Mot de passe
                            </Text>
                            <TextInput
                                autoCapitalize="none"
                                placeholderTextColor="#B8B8B8"
                                placeholder="Ancien mot de passe "
                                secureTextEntry={!ancienPasswordVisible}
                                onChangeText={handleChange("oldPassword")}
                                onBlur={() => {
                                    handleBlur("oldPassword");
                                    setFieldTouched("oldPassword");
                                    setIsFormDirty(true);
                                }}
                                value={values.oldPassword}
                                style={{
                                    backgroundColor: "#FAFAFA",
                                    width: "83%",
                                    height: "13%",
                                    bottom: "0%",
                                    borderRadius: 10,
                                    paddingLeft: 10,
                                    borderColor:
                                        (touched.oldPassword || isFormDirty) && errors.oldPassword
                                            ? palette.angry
                                            : palette.lightDark,
                                    borderWidth: 0.5,
                                    color: 'black'

                                }}
                            />
                            <TouchableOpacity
                                style={{ bottom: "11%", alignSelf: "flex-end", right: "22.5%" }}
                                onPress={toggleAncienPasswordVisibility}
                            >
                                <Ionicons
                                    name={ancienPasswordVisible ? "eye" : "eye-off"}
                                    size={28}
                                    color="#636e72"
                                />
                            </TouchableOpacity>

                            <Text style={styles.label2}>
                                Nouveau mot de passe
                            </Text>
                            <TextInput
                                autoCapitalize="none"
                                placeholderTextColor="#B8B8B8"
                                placeholder="Nouveau mot de passe "
                                secureTextEntry={!newPasswordVisible}
                                onChangeText={handleChange("newPassword")}
                                onBlur={() => {
                                    handleBlur("newPassword");
                                    setFieldTouched("newPassword");
                                    setIsFormDirty(true);
                                }}
                                value={values.newPassword}
                                style={{
                                    ...styles.inputs,
                                    borderColor:
                                        (touched.newPassword || isFormDirty) && errors.newPassword
                                            ? palette.angry
                                            : palette.lightDark,
                                    color: 'black'

                                }}
                            />

                            <TouchableOpacity
                                style={{ bottom: "20%", alignSelf: "flex-end", right: "22.5%" }}
                                onPress={toggleNewPasswordVisibility}
                            >
                                <Ionicons
                                    name={newPasswordVisible ? "eye" : "eye-off"}
                                    size={28}
                                    color="#636e72"
                                />
                            </TouchableOpacity>

                            <Text style={styles.label3}>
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
                                    ...styles.inputs2,
                                    borderColor:
                                        (touched.confirmPassword || isFormDirty) && errors.confirmPassword
                                            ? palette.angry
                                            : palette.lightDark,
                                    color: 'black'
                                }}
                            />

                            <TouchableOpacity
                                style={{ bottom: "29%", alignSelf: "flex-end", right: "22.5%" }}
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
                                            values.confirmPassword && values.confirmPassword ? palette.colorProject : "#ccc",
                                    },
                                ]}
                                onPress={handleSubmit as any} // Use handleSubmit provided by Formik
                                disabled={!values.confirmPassword || !values.confirmPassword}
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
        </SafeAreaView>
    )
}

export default ChangerPasswordScreen;
