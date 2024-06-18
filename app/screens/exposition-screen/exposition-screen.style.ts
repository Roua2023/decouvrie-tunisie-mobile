
import {StyleSheet, Dimensions} from 'react-native';
import { sizes, spacing2 } from '../../theme/spacing';
import { palette } from '../../theme/palette';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  mainContainer: {
    display: 'flex',
    flex: 1,
    flexDirection: "column",
    marginTop: "-10%",
    // backgroundColor:palette.lightOrange,
  },
  textStyle: {
    fontFamily: 'BalooBhaijaan2',
    fontSize: 20,
  },
  container: {
    left: "4%",
    marginTop: "-8%",
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    marginBottom: 10,
    width: "90%",
  },
  switchLabel: {
    fontSize: 16,
    marginRight: "7%",
  },
  mainTitle: {
    fontSize: 25,
    fontWeight: "bold",
    fontFamily: 'BalooBhaijaan2',
    color: "black",
    left: "3%",
    
  },
  secondTitle: {
    fontSize: 20,
    fontFamily: 'BalooBhaijaan2',
    color: "black",
    left: "3%",
  },
  // expoCard: {
  //   display: "flex",
  //   justifyContent: "center",
  //   alignItems: "center",
  //   backgroundColor: "#6b7280",
  //   flex: 1,
  //   height: 160,
  //   borderRadius: 8,
  //   // transform: [
  //   //   { perspective: 1000 }, 
  //   //   { rotateY: '50deg' }  // Ajustez cette valeur pour obtenir l'effet 3D souhaité
  //   // ],
  // },
  // expoImage: {
  //   height: "100%",
  //   width: "100%",
  //   borderRadius: 8,
  // },

   
  expoCard: {
    position: 'relative',
    marginBottom: 16,
  },
  expoImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  hoverTextContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 5,
    borderRadius: 5,
  },
  hoverText: {
    color: 'white',
    fontSize: 16,
  },



  codeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 16,
  },
  codeInput: {
    borderWidth: 1,
    borderColor:"black",
    borderRadius: 8,
    padding: 8,
    marginRight: 6,
    marginLeft: 6,
    flex: 1,
  },
  codeButton: {
    backgroundColor: "#FFF1AA",
    paddingVertical: 12,
    borderWidth: 1,
    borderColor:"black",
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 8,
  },
  codeButtonText: {
    color: "black",
    fontSize: 16,
  },
});