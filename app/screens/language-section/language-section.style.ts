/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8EAED',
      },
      tasksWrapper: {
        // paddingTop: 48,
        paddingTop: 10,
        paddingHorizontal: 20,
      },
      sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color:palette.black,
      },
      sectionSousTitle:{
        fontSize: 18,
        fontWeight: 'bold',
        color:palette.colorProjectBlue,
      },
      items: {
        marginTop: 30,
      },
      writeTaskWrapper: {
        // backgroundColor:palette.grey,
        position: 'absolute',
        marginLeft:40,
        borderRadius:50,
        bottom: 20,
        height:80,
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        shadowOpacity: 0.75,
       
      },
      input: {
        paddingVertical: 15,
        paddingHorizontal: 15,
        backgroundColor: '#FFF',
        borderRadius: 60,
        borderColor: palette.black,
        borderWidth: 1,
        width: 250,
        color:palette.black,
      },
      addWrapper: {
        width: 60,
        height: 60,
        backgroundColor: '#FFF',
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: palette.black,
        borderWidth: 1,
      },
      addText: {
        fontSize:25,
        color:palette.black,
      },
      flag: {
        fontSize: 30,
      },
      item: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
      },
      itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap'
      },
      square: {
        width: 36,
        height: 45,
        // backgroundColor: '#55BCF6',
        // opacity: 0.4,
        borderRadius: 5,
        marginRight: 25,
      },
      itemText: {
        fontSize:16,
        maxWidth: '100%',
        color:palette.black,
      },
      circular: {
        width: 12,
        height: 12,
        borderColor: '#55BCF6',
        borderWidth: 2,
        borderRadius: 5,
      },
      icon: {
        width: 24,
        height: 24,
      },
});
