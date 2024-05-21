

import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;


export const styles = StyleSheet.create({
container:{
    
         flex:1,
         
        //  backgroundColor:palette.darkGrey

    },

maincontainer:{
        flex:1,
    
    // backgroundColor:palette.deepPurple,
         alignItems:"center",
    //  justifyContent:"center",
    flexDirection:'column',
    },

    bottomContainer:{
        borderTopColor:'black',
        borderTopWidth:1,
        width:screenWidth,
        alignItems:'center',
        paddingVertical:15,

    },
    bottomControls:{
       
        flexDirection:'row',
        justifyContent:"space-between",
        width:'80%',

    },
   
    artworkWrapper:{
        width:"95%",
        height:"66%",
    alignItems:'center',
        marginBottom:25,
        top:"2%",
        // backgroundColor:palette.colorProject,
        shadowColor:palette.lightOrange,
     
        shadowOffset:{
            width:5,
            height:5,
        },
        shadowOpacity:0.7,
        shadowRadius:10,
        elevation:15
    },
    artworkimage:{
        width:'100%',
        height:'100%',
        //borderRadius:10,
        
    },


    titleexpo:{
        fontSize:18,
        fontWeight:'600',
        textAlign:"center",
        color:'black'
    },
    categ:{

        fontSize:16,
        fontWeight:'200',
        textAlign:"center",
        color:'black'
    },

    progressContainer:{
        width:350,
        height:40,
        marginTop:25,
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
        marginTop:"1%",
    },
})
