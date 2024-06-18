
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  view:{
    marginLeft:15,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: palette.black,
    marginRight:15,
  },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: palette.white,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: "#333333",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  categoryBtnActive: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: palette.colorProject,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: "#333333",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  categoryBtnTxt: {
    marginLeft: 5,
    color: palette.black,
  },
  categoryBtnTxtActive: {
    marginLeft: 5,
    color: palette.white,
  },


    // mainContainer: {
    //     display: 'flex',
    //     flex: 1,
    //    flexDirection:"column"
    //   },
    //   textStyle: {
    //     fontFamily: 'BalooBhaijaan2',
    //     fontSize: 20,
    //   },

    //   container: {

    //     left:"4%",

    //     marginTop: "20%",


    //  },
 
})