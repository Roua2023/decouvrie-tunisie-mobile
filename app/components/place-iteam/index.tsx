import React, { FC } from 'react'
import { 
    Text, 
    View,
    Image,
 } from 'react-native'
import { palette } from '../../theme/palette'
import AntDesign from 'react-native-vector-icons/AntDesign'

const PlaceIteam: FC = (  ) => {
    return (
        <View style={{
            width:140,backgroundColor:palette.white,
            borderRadius:10,padding:10,margin:5,elevation:0.4
        }}>
         {/* {place?.photos?   */}
         <Image 
            source={require('./../../../assets/images/img1.jpeg')}
            style={{ width: 120, height: 80, borderRadius: 10 }}
            />
          {/* <Image source={require('./../../../assets/placeholder.jpg')}
          style={{ width: 130, height: 100, borderRadius: 9 }}
          /> */}
                <Text 
                  numberOfLines={2}
                style={{fontFamily:'raleway-bold', color:palette.black,
                fontSize:16,marginTop:5}}>Musée Bardo</Text>
                 <Text 
                 numberOfLines={2}
                 style={{fontFamily:'raleway',
                fontSize:13,marginTop:5,color:palette.darkGrey}}>
                    addresse
                    </Text>
                  <View
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                marginTop:5,
                flexDirection: "row",
                marginBottom:-5
              }}
            >
              <AntDesign name="star" size={20} color={palette.colorProject} />
              <Text style={{color:palette.black}}>3</Text>
            </View>
        </View>
    )
}

export default PlaceIteam
