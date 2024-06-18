/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        marginTop: 0,
        backgroundColor: 'rgba(0,0,0,.5)',
        position: 'relative',
      },
      modalView: {
        margin: 20,
        width: screenWidth - 20,
        // height: height / 2,
    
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
      title: {
        fontSize: 18,
        fontWeight: '600',
      },
      languageItem: {
        width: '100%',
        height: 50,
        borderRadius: 10,
        borderWidth: 0.5,
        marginTop: 10,
        paddingLeft: 10,
        flexDirection: 'row',
        alignItems: 'center',
      },
      icon: {
        width: 24,
        height: 24,
      },
      btns: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
      },
      btn1: {
        width: '40%',
        height: 50,
        borderWidth: 0.5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
      },
      btn2: {
        width: '40%',
        height: 50,
        borderWidth: 0.5,
        borderRadius: 10,
        backgroundColor: '#4B68E9',
        justifyContent: 'center',
        alignItems: 'center',
      },

       map: {
        ...StyleSheet.absoluteFillObject,
    },
    bottomSheetContent: {
        backgroundColor: 'white',
        padding: 16,
        height: 450,
    },
    sheetTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    sheetText: {
        fontSize: 16,
    },
    placeContainer: {
        width: screenWidth - 35,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 10,
        margin: 15,
        elevation: 0.4,
    },
    placeImage: {
        width: 120,
        height: 80,
        borderRadius: 10,
        marginBottom: 10,
    },
    placeName: {
        fontFamily: 'raleway-bold',
        color: 'black',
        fontSize: 16,
        marginTop: 5,
        textAlign: 'center',
    },
    placeAddress: {
        fontFamily: 'raleway',
        fontSize: 13,
        marginTop: 5,
        color: 'darkgrey',
        textAlign: 'center',
        marginBottom:10

    },
    placeRating: {
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        marginTop: 5,
        marginBottom:10
      
    },
    placeRating2: {
      display: "flex",
      alignItems: "center",
      flexDirection: "row",
      marginTop: 8,
      marginBottom:15
    
  },

    container: {
      width: screenWidth - 35,
      height:screenHeight-700,
      backgroundColor: palette.white,
      borderRadius: 10,
      padding: 10,
      margin: 25,
      marginLeft:16,
      elevation: 0.4,
  },
  scrollContainer: {
      flexDirection: 'row',
      borderWidth: 0.5,
    marginBottom:20,
    borderColor: 'black', // Couleur de la bordure
    borderRadius: 15, // Rayon de la bordure
  },
  scrollContainer2: {
    flexDirection: 'row',
    borderWidth: 0.5,
  marginBottom:0,
  borderColor: 'black', // Couleur de la bordure
  borderRadius: 15, // Rayon de la bordure
},
  itemContainer: {
    marginLeft:38,
    marginRight: 18,
    marginTop: 12,
    justifyContent: 'center', // Pour centrer verticalement les éléments
    alignItems: 'center', // Pour centrer horizontalement les éléments
  },


  image: {
      width: 60,
      height: 60,
      // borderRadius: 20,
      marginLeft:28  },

  distanceText: {
    fontFamily: 'raleway',
    fontSize: 13,
    marginTop: 5,
    color: palette.black,
    textAlign: 'center',
},

verticalScrollContainer: {
  flex: 1,
},


modalContent: {
  backgroundColor: 'white',
  borderRadius: 10,
  padding: 20,
  alignItems: 'center',
  elevation: 5,
},

evaluationText: {
  marginTop: 20,
  fontSize: 16,
   fontWeight: '500',
   color:palette.black
  },

  progressContainer:{

    width:350,
    height:40,
    marginTop:"-6%",
    flexDirection:'row',
 },
 descControls:{
  width:'100%',
  flexDirection:'row',
  // justifyContent:'space-between',
  paddingLeft:90,
},
descControls2:{
  // flexDirection: 'row',
  borderWidth: 1,
// marginBottom:0,
borderColor: 'black', // Couleur de la bordure
borderRadius: 15, // Rayon de la bordure
}
});
