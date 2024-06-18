import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop:"25%",
    
    // paddingVertical: 10,
  },
  iconsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  profileContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // paddingTop: "2%",
  },
  profileImageContainer: {
    borderWidth: 2,
    borderColor: palette.colorProject,
    borderRadius: screenWidth / 8,
    padding: 2,
  },
  profileImage: {
    width: screenWidth / 4,
    height: screenWidth / 4,
    borderRadius: screenWidth / 8,
  },
  fullName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: palette.black,
    paddingTop: 5,
  },
  email: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.black,
  },
  settingsTable: {
    marginTop: "10%",
    width: '90%',
    borderWidth: 1, // Ajouter une bordure au tableau
    borderColor: '#DDD', // Couleur de la bordure
    borderRadius: 5, // Bordure arrondie
  },
  settingsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },
  settingsLabel: {
    fontSize: 16,
    color: palette.black,
  },
  logoutButton: {
    width: '80%',
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: "20%",
    borderWidth: 1,
    borderColor: palette.colorProject,
    backgroundColor:palette.colorProject,
    borderRadius: 5,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: palette.white,
    
  },
});
