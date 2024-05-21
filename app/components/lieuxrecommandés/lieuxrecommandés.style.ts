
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
 
})
