import { StyleSheet, Dimensions } from 'react-native';
import { palette } from '../../theme/palette';
import { typography } from '../../theme';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchBar: {
    backgroundColor: '#fff',
    paddingHorizontal: screenWidth * 0.05,
    paddingVertical: 10,
    marginHorizontal: screenWidth * 0.05,
    marginTop: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  sectionHeader: {
    backgroundColor: palette.colorProject,
    paddingVertical: 10,
    paddingHorizontal: screenWidth * 0.05,
    borderRadius: 10,
  },
  sectionHeaderText: {
    fontSize: 18,
    color: "white",
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: screenWidth * 0.05,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: '#FFF1AA',
    padding: screenWidth * 0.03, // Réduit le rembourrage
    marginVertical: screenHeight * 0.015, // Réduit la marge verticale
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  avatar: {
    width: screenWidth * 0.18, // Réduit la taille de l'avatar
    height: screenWidth * 0.18,
    borderRadius: screenWidth * 0.075,
    marginRight: screenWidth * 0.02, // Réduit la marge
  },
  textContainer: {
    // flex: 1,
    marginLeft: screenWidth * 0, // Réduit la marge
  },
  name: {
    fontSize: screenWidth * 0.04, // Réduit la taille de la police
    fontWeight: 'bold',
    color: palette.colorProject,
    fontFamily: typography.secondary,
    marginBottom: screenWidth * 0.01, // Réduit la marge
  },
  location: {
    fontSize: 15, // Réduit la taille de la police
    color: '#666',
    fontFamily: typography.secondary,

  },
  
  detailsContainer: {
    flex:1,
    flexDirection: 'column',
    alignItems: 'center',
    // marginTop: screenWidth * 0.02,
  },
  time: {
    fontSize: 15,
    color: palette.colorProjet1,
  },
  duration: {
    fontSize: 15,
    color: '#666',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: screenHeight * 0.02,
    marginLeft: "4%",
    marginTop: "-10%",

  },
  title: {
    fontSize: screenWidth * 0.06,
    fontWeight: 'bold',
    color: 'black',
    fontFamily: typography.secondary,
    marginRight: screenWidth * 0.05,
    marginLeft:"3%", // ajuster la marge à votre convenance
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: screenWidth * 0.04,
    color: '#666',
  },
});
