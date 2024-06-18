import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
      },
      map: {
        width: Dimensions.get("screen").width,
        height: Dimensions.get("screen").height -73,
        // borderRadius: 50,
        // overflow: 'hidden',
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
      overlayContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 5,
        padding: 5,
    },
    overlayText: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    itineraryContainer: {
      padding: 10,
      backgroundColor: 'white',
      borderBottomWidth: 1,
      borderColor: '#ddd',
  },
  itineraryText: {
      fontSize: 16,
      color:palette.black,
      fontWeight: 'bold'
  }
});