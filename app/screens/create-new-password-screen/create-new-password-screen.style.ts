/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    submitButton: {
        width: "50%",
        alignSelf: "center",
        height: "13%",
        borderRadius: 20,
        marginTop: 20,
        bottom: "25%",
        right: "7.9%",
    },

    label: {
        fontSize: 17, 
        fontWeight: "500", 
        bottom: "0%", 
        color:'black'
    },

    label2:{
        fontSize: 17, 
        fontWeight: "500", 
        bottom: "12%" , 
        color:'black'
    },

    inputs:{
        backgroundColor: "#FAFAFA",
        width: "83%",
        height: "13%",
        bottom: "12%",
        borderRadius: 10,
        paddingLeft: 10,
        borderWidth: 0.5,
    }

});