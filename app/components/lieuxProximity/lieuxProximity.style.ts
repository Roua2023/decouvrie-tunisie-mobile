
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: palette.black,
    marginBottom: 8,
    flexDirection:'row',
    marginRight:15,
  },
  item: {
    backgroundColor: palette.white,
    padding: 10,
    borderRadius: 10,
    marginRight: 20,
    flexDirection: "row",
    alignItems: "center",
    width:screenWidth-19,
    height: 125,
  },
  image: {
    width: 150,
    height: 100,
    borderRadius: 10,
    marginRight: 10,
  },
  itemTxt: {
    fontSize: 14,
    fontWeight: "600",
    color: palette.black,
    marginBottom: 8,
    width:screenWidth-200,
  },
  itemRating: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.black,
    marginLeft: 5,
  },
  itemReviews: {
    fontSize: 14,
    color: '#999',
   marginLeft:10
  },

  view:{
    marginLeft:12,
    marginBottom:20,
  },
  itemLocationTxt: {
    fontSize: 12,
    marginLeft: 5,
    color:palette.black
  },
})
