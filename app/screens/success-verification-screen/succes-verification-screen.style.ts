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
        backgroundColor: palette.colorProjectBlue,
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
        fontSize: 20,
        width: "90%",
        alignSelf: "center",
        textAlign:'center',
        top: "15%",
        lineHeight: 25, 
    },

    image:{
        width: "55%",
        height: "40%",
        alignSelf: "center",
        top: "65%",
    }
})
