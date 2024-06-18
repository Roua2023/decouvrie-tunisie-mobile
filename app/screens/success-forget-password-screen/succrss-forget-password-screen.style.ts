import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  
    textButton: {
        fontSize: 22,
        color: "white",
        textAlign: "center",
        top: "25%",
        fontWeight: "500",
    },

    button:{
        backgroundColor: palette.colorProject,
        width: "60%",
        height: "7.5%",
        alignSelf: "center",
        borderRadius: 20,
        top: "15%",
    },

    titre:{
        textAlign: "center", 
        fontSize: 27, 
        fontWeight: "600", 
        color:palette.lightDark, 
    },

    message:{
        color: "#A6A6A6",
        fontSize: 18,
        width: "89%",
        textAlign: "center",
        alignSelf: "center",
        top: "15%",
        lineHeight: 24, 
    },

    image:{
        width: "55%",
        height: "40%",
        alignSelf: "center",
        top: "65%",
    }
})
