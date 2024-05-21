
import {StyleSheet, Dimensions} from 'react-native';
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
})
