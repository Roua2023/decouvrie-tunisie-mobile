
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
  expoCard: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6b7280",
    flex: 1,
    height: 160,
    borderRadius: 8,
    // transform: [
    //   { perspective: 1000 }, 
    //   { rotateY: '50deg' }  // Ajustez cette valeur pour obtenir l'effet 3D souhaité
    // ],
  },
  expoImage: {
    height: "100%",
    width: "100%",
    borderRadius: 8,
  },
});