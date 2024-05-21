/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';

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
        height: Dimensions.get("screen").height ,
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
      }
});
