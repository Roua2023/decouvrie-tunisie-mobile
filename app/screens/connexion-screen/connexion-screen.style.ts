
import {StyleSheet, Dimensions} from 'react-native';
import { palette } from '../../theme/palette';

export const screenWidth = Dimensions.get('screen').width;
export const screenHeight = Dimensions.get('screen').height;



export const styles = StyleSheet.create({

   

      header:{


        top:"20%",
      },

      submitButton: {
        width: '80%', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8,
         backgroundColor: palette.colorProject, marginTop: "18%", alignItems: 'center', justifyContent: 'center'
      },
      root: {
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        margin: 5,
        marginTop:10
        
      },
      body:{


        top:"80%",
         left: "7.5%",
          justifyContent: "space-between",
         
      },

textInputV2:{
  backgroundColor: "#FAFAFA",
  width: "83%",
  height: "13%",
  bottom: "4%",
  borderRadius: 10,
  paddingLeft: 10,
},

    












container: {
  
  flex: 1,
  
},

topImageContainer: {
  top:"5%",
},
      topImage: {
        // width: "100%",
        // height: 130,
        width:150,
        height: 150,
        alignSelf: "center",
       
      },
      helloContainer: {
        top:"8%"
      },
      helloText: {
        textAlign: "center",
        fontSize:30,
        fontWeight: "500",
        color: "#262626",
      },
      signInText: {
        textAlign: "center",
        fontSize: 18,
        color:"#262626",
        top:80,

      },

  inputContainer:{
    
    backgroundColor:palette.white,
    flexDirection:"row",
    justifyContent:"flex-start",
    borderRadius:20,
    marginHorizontal:40,
    elevation:10,
    marginVertical:20,
    alignItems:"center",
    height:50,
    top:"30%",
  },
  inputIcon:{
    marginLeft:50,

  },

  textInput:{
// flex:1,

  },
  forgotPasswordText:{
color:palette.colorProject,
textAlign:"left",
// width:"75%",

fontSize:15,
top:100,
left:"13%",
fontWeight:"bold",


  },

  registerText:{
    color:palette.colorProject,
    textAlign:"center",
    // width:"75%",
    
    fontSize:15,
    top:40,
    
    fontWeight:"bold",
  },

  LoginButtonContainer:{
flexDirection:"row",
marginTop:"50%",
width:"100%",
height:"6%",
justifyContent:"center",
  },



  loginButton:{
    backgroundColor:palette.colorProject,
borderRadius:20,
color:palette.white,
textAlign:"center",
fontSize:25,
width:"90%",
height:"100%",
fontWeight:"bold"

  }
})
