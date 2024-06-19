import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  
  view:{
    width: '100%', 
    height: '100%', 
    backgroundColor: 'white', 
    borderTopLeftRadius: 240,
    // borderTopRightRadius:90, 
    marginTop: -290, 
    alignItems: 'center', 
    paddingTop: 5, 
    paddingHorizontal: 14, 
  
    paddingBottom: 100, 
    flexDirection: 'column', 
    justifyContent: 'flex-start' 
  },

  titre: {
    color: "black",
    fontWeight: "bold",
    fontSize: 25,
  },

  avatarContainer: {
    width: screenWidth / 3 - 20, // 3 avatars par ligne avec un espace de 20 entre chaque avatar
    height: screenWidth / 3 - 20,
    margin: 8,
    borderRadius: 10,
    // borderWidth: 2,
    // borderColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  soustitre: {
    color: "#A6A6A6",
    fontWeight: "500",
    fontSize: 17,
    textAlign: 'center',
    top: "4%",
  },

  submitButton: {
    width: "80%",
    alignSelf: "center",
    height: "10%",
    borderRadius: 20,
    paddingBottom:10,
    marginTop: 25,
    bottom: "9%",
    // right: "1%",
  },

  labels: {
    fontSize: 16, 
    fontWeight: "500",
    color:'black',
    bottom:"3.9%",
    left:"2%"
  },

  inputs:{
    backgroundColor: "#FAFAFA",
    color:'black',
    width: "100%",
    height: "9%",
    bottom: "5%",
    borderRadius: 10,
    paddingLeft: 10,
    borderWidth: 0.5,
    
  },

  textButton: {
    color: "white",
    fontSize: 19,
    fontWeight: "600",
    textAlign: "center",
    top: "30%",
  },

  icon: {
    bottom: "12%",
    alignSelf: "flex-end", 
    right: "6%" 
  },

  iconEyes: {
    bottom: "10%",
    alignSelf: "flex-end", 
    right: "6%" 
  },
  
  link: {
    fontSize: 15, 
    color: "#A6A6A6", 
    fontWeight: "500",
    bottom:50,
  },

  disabledButton: {
    backgroundColor: '#ccc',
  },

  root: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    margin: 5,
    marginTop:10
    
  },

})
