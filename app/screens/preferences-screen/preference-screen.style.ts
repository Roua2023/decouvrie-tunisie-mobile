import { StyleSheet, Dimensions } from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({



  mainContainer: {
    display: 'flex',
    flex: 1,
   flexDirection:"column"
  },
  textStyle: {
    fontFamily: 'BalooBhaijaan2',
    fontSize: 20,
  },

  container: {
    // flex: 1,
    // alignItems: 'flex-start',
    left:"4%",
   
    marginTop: "20%",
    
    
 },
 selectedCategory: {
  backgroundColor: palette.colorProject,
},
logoutButton: {
  width: '80%',
  paddingHorizontal: 20,
  paddingVertical: 15,
  alignItems: 'center',
  justifyContent: 'center',
  // marginTop: "40%",
  marginBottom:"5%",
  borderWidth: 1,
  borderColor: palette.colorProject,
  backgroundColor:palette.colorProject,
  borderRadius: 5,
  left:10,
},
logoutButtonText: {
  fontSize: 20,
  fontWeight: 'bold',
  color: palette.white,
  
},

link: {
  fontSize: 24, 
  color: "black", 
  fontWeight: "700",
},













  // container: {
    
  //   justifyContent: 'space-between',
  
  //   marginTop: '30%',
  // },
  // categoryButton: {
  //   borderRadius: 20,
  //   borderWidth: 1,
  //   borderColor: palette.black,
  //   justifyContent:"center",
  //   flexDirection:"row",
  //   paddingVertical: 15,
  //   paddingHorizontal: 20,
  //   alignItems:"center",
  //   marginBottom: "20%",
  //   width: '45%', 
  //   display:"flex",
  
    
    
    
  // },
  // selectedCategory: {
  //   backgroundColor: palette.lighterGrey,
  // },
//   saveButton: {
//     marginTop: 20,
//     backgroundColor: 'green',
   
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//     alignSelf: 'center', // Alignez le bouton en bas à droite
//   },
  // logoutButton: {
  //   width: '80%',
  //   paddingHorizontal: 20,
  //   paddingVertical: 15,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   marginTop: "10%",
  //   borderWidth: 1,
  //   borderColor: palette.colorProject,
  //   backgroundColor:palette.colorProject,
  //   borderRadius: 5,
  //   left:10,
  // },
  // logoutButtonText: {
  //   fontSize: 18,
  //   fontWeight: 'bold',
  //   color: palette.white,
    
  // },

  // link: {
  //   fontSize: 24, 
  //   color: palette.colorProjet1, 
  //   fontWeight: "700",
  // },
});
