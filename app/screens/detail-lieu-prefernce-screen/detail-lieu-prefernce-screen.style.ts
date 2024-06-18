import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({

    backgroundImageContainer: {
      elevation: 20,
      marginHorizontal: -0.5,
      marginTop: 1,
      alignItems: 'center',
      width:screenWidth-35,
      height: 430,
    },
    backgroundImage: {
      height: '105%',
      width: '100%',
      borderRadius: 20,
      overflow: 'hidden',
    },
    image:{
      borderRadius:100,
      width:25,
      height:25,
    },
    header: {
      paddingVertical: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 10,
    },
    headerBtn: {
      height: 50,
      width: 50,
      backgroundColor: palette.white,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerBtnRaiting: {
      height: 50,
      width: 150,
      backgroundColor: palette.white,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    ratingTag: {
      height: 30,
      width: 35,
      backgroundColor: palette.colorProjectBlue,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    virtualTag: {
      top: -20,
      width: 120,
      borderRadius: 10,
      height: 40,
      paddingHorizontal: 20,
      backgroundColor: palette.colorProjetOrange,
      justifyContent: 'center',
      alignItems: 'center',
    },
    interiorImage: {
      width: screenWidth / 3 - 20,
      height: 80,
      marginRight: 10,
      borderRadius: 10,
    },
    footer: {
      marginTop:32,
      height: 70,
      backgroundColor: palette.white,
      borderRadius: 10,
      paddingHorizontal: 20,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 10,
    },
    bookNowBtn: {
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: palette.colorProjetOrange,
      borderRadius: 10,
      paddingHorizontal: 20,
    },
    detailsContainer: {flex: 1, paddingHorizontal: 20, marginTop: 40},
    facility: {flexDirection: 'row', marginRight: 15},
    facilityText: {marginLeft: 5, color: palette.grey},


    modalBackGround: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      width: '80%',
      backgroundColor: 'white',
      paddingHorizontal: 20,
      paddingVertical: 30,
      borderRadius: 20,
      elevation: 20,
    },
    headerPop: {
      width: '100%',
      height: 40,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },

    readMoreButton: {
      color: '#EB5757',
      fontSize: 16,
      fontWeight: '600',
      marginTop: 8,
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      margin: 20,
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
     
    },
    modalText: {
      marginBottom: 15,
      textAlign: 'center',
    },
    closeButton: {
      backgroundColor: '#EB5757',
      color: 'white',
      borderRadius: 10,
      padding: 10,
      // elevation: 2,
      textAlign: 'center',
    },
  
});
