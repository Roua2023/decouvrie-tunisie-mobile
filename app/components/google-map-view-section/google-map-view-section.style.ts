import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
      },
      map: {
        width: '100%', 
        height: 350 
      },
      buttonContainer: {
        position: 'absolute',
        bottom: 20,
        width: '100%',
        alignItems: 'center',
      },
      markerImage: {
        width: 40,
        height: 40, 
        borderRadius: 20,
      },
      title: {
        fontSize: 22,
        fontWeight: "700",
        color: palette.black,
        marginLeft:"2%",
         Top: "-5%"
      },
      marker:{
        width: 20,
        height: 25
      }
});