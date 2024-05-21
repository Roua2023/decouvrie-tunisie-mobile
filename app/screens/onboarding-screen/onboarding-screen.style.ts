

import {StyleSheet, Dimensions} from 'react-native';
import {palette} from '../../theme/palette';
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;




export const styles = StyleSheet.create({

    textstyle:{
    color: palette.white,
     fontSize: 30,

      fontWeight: 'bold',
    },


  textstylep:{
    color: palette.white,
     lineHeight: 25,
      marginTop: 15
  },
  details: {
    height: '50%',
    bottom: 0,
    position: 'absolute',
    top:"40%",
    paddingHorizontal: 40,
  },
  btn: {
    height: 50,
    width: "60%",
    backgroundColor: palette.white,
    marginTop: 20,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
