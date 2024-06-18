import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: "#FAFAFA",
    },
    backButton: {
      width: 40,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 20,
      marginTop: 40,
    },
    content: {
      top: "2.5%",
      justifyContent: "center",
      alignItems: "center",
    },
    title: {
      fontSize: 30,
      fontWeight: "600",
      textAlign: "center",
      color: 'black',
    },
    subtitle: {
      fontSize: 16,
      color: "#A6A6A6",
      marginTop: 10,
      textAlign: "center",
      lineHeight: 26, 
    },
    email: {
      color: "#121212",
      fontSize: 18,
      top: "10%",
      textAlign: "center",
    },
    codeInputContainer: {
      top: "20%",
    },
    codeFieldRoot: {
      marginTop: 20,
    },
    cell: {
      width: 55,
      height: 50,
      borderWidth: 1,
      textAlign: "center",
      marginHorizontal: 5,
      borderRadius: 10,
    },
    cellText: {
      color: "#121212",
      fontSize: 35,
      left: "30%",
      top: "7.5%",
    },

    textButton:{
      fontSize: 22,
      color: "white",
      textAlign: "center",
      paddingTop:'5%',
      // top: "25%",
      fontWeight: "500",
    },

    button: {
      backgroundColor: palette.colorProject,
      width: "60%",
      height: "21%",
      alignSelf: "center",
      borderRadius: 20,
    },
    iconsContainer: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
    },
})