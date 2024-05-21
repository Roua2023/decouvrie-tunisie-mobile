import { StyleSheet, Dimensions } from 'react-native';
import { palette } from '../../theme/palette';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({

  
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
     
     
    },


    searchBar: {
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginHorizontal: 20,
        marginTop: 10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 3,
      },
    sectionHeader: {
      backgroundColor:  palette.colorProject,
      //"#FFEFA7",
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    sectionHeaderText: {
      fontSize: 18,
      color:"white",
      fontWeight: 'bold',
    },
    list: {
      paddingHorizontal: 14,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFF1AA',
      padding: 15,
      marginVertical: 5,
      borderRadius: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 5,
      elevation: 3,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: 15,
    },
    textContainer: {
      flex: 1,
    },
    name: {
      fontSize: 18,
      fontWeight: 'bold',
      color: palette.colorProject,
    },
    location: {
      fontSize: 14,
      color: '#666',
    },
    detailsContainer: {
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    time: {
      fontSize: 14,
      color: palette.colorProjet1,
      marginBottom: 5,
    },
    duration: {
      fontSize: 12,
      color: '#666',
      marginTop: 5,
    },
    titleContainer: {
         width: screenWidth,
          flexDirection: 'row',
          alignItems: 'flex-start',
          //justifyContent: 'space-between',
          padding: 4,
          marginBottom:"3%",
          left:"1%",
         
          fontWeight: 'bold',
          marginTop: -30, 
  
  
      // backgroundColor: '#fff',
      // borderBottomWidth: 1,
      // borderBottomColor: '#ccc',
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#666',  },
  });