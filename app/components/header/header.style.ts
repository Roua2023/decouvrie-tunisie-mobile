

import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({

    container: {

        width: screenWidth,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 8,
        marginBottom:"18%",
      },
      logo: {
        width: 50,
        height: 50,
      },
      profileContainer: {
        width: 50,
        height: 50,
        borderRadius: 40,
        borderWidth: 1,
        borderColor: palette.colorProject, // Assurez-vous d'importer la palette correctement
        alignItems: 'center',
        justifyContent: 'center',
      },
      profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 40,
      },
      logocontainer: {
        display:"flex",
        alignItems:"center",
    
        flexDirection:"row",
      },
})
