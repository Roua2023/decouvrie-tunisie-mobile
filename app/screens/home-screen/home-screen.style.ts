/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  // mainContainer: {
  //   display: 'flex',
  //   flex: 1,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  // textStyle: {
  //   fontFamily: 'BalooBhaijaan2',
  //   fontSize: 20,
  // },
  // btn: {
  //   height: 50,
  //   width: 120,
  //   backgroundColor: palette.white,
  //   marginTop: 20,
  //   borderRadius: 7,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  mainContainer: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    fontFamily: 'BalooBhaijaan2',
    fontSize: 30,
    color:'black'
  },
  
});
