import {StyleSheet, Dimensions, View} from 'react-native';
import { palette } from '../../theme/palette';
import { plugins } from '../../../babel.config';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 0,
        backgroundColor: 'rgba(0,0,0,.5)',
      },
      modalView: {
        margin: 20,
        width: screenWidth - 20,
        // height: height / 2,

        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
      },
      title: {
        fontSize: 18,
        fontWeight: '600',
        color:palette.black
      },
      languageItem: {
        width: '100%',
        height: 60,
        borderRadius: 10,
        borderWidth: 0.5,
        marginTop: 10,
        paddingLeft: 10,
        flexDirection: 'row',
        alignItems: 'center',
      },
      icon: {
        width: 24,
        height: 24,
      },
      btns: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 20,
      },
      btn1: {
        width: '40%',
        height: 50,
        borderWidth: 0.5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
      },
      btn2: {
        width: '40%',
        height: 50,
        // borderWidth: 0.5,
        borderRadius: 10,
        backgroundColor: palette.colorProject,
        justifyContent: 'center',
        alignItems: 'center',
      },
});