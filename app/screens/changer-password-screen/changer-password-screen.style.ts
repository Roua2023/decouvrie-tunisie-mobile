/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    submitButton: {
        width: "40%",
        alignSelf: "center",
        height: "10%",
        borderRadius: 20,
        marginTop: 10,
        bottom: "25%",
        right: "7.9%",
    },

    label: {
        fontSize: 17, 
        fontWeight: "500", 
        bottom: "-1%", 
        color:'black'
    },

    label2:{
        fontSize: 17, 
        fontWeight: "500", 
        bottom: "8%" , 
        color:'black'
    },
    label3:{
        fontSize: 17, 
        fontWeight: "500", 
        bottom: "17%" , 
        color:'black'
    },

    inputs:{
        backgroundColor: "#FAFAFA",
        width: "83%",
        height: "13%",
        bottom: "9%",
        borderRadius: 10,
        paddingLeft: 10,
        borderWidth: 0.5,
    },
    inputs2:{
        backgroundColor: "#FAFAFA",
        width: "83%",
        height: "13%",
        bottom: "18%",
        borderRadius: 10,
        paddingLeft: 10,
        borderWidth: 0.5,
    }

});
