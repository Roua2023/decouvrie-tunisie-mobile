/* eslint-disable @typescript-eslint/no-unused-vars */
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    facility: {flexDirection: 'row', marginRight: 15},
    centeredView: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          },

          modalContent: {
            backgroundColor: 'white',
            borderRadius: 10,
            padding: 20,
            alignItems: 'center',
            elevation: 5,
          },

          title: {
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 30,
            color:palette.black

          },  
           evaluationText: {
          marginTop: 20,
            fontSize: 16,
           fontWeight: '500',
           color:palette.black
          },



          progressContainer:{

            width:350,
            height:40,
            marginTop:"-6%",
            flexDirection:'row',
         },
         
         progressLabelContainer:{
            width:340,
            flexDirection:'row',
            justifyContent:'space-between',
         
         },
         progressLabelTxt:{
            color:'black',
         
         },
         descControls:{
            width:'60%',
            flexDirection:'row',
            justifyContent:'space-between',
            marginTop:"-5%",
            marginLeft:'19%',
         },
         
       
        
});
