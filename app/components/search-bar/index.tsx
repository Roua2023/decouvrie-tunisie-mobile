import React, { FC } from 'react'
import { 
    Dimensions, 
    Text, 
    View,
    Image,
    TextInput
 } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../theme/palette';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SearchBar: FC = (  ) => {
    return (
        <View>
        {/* <LinearGradient
          // Background Linear Gradient
          colors={[palette.white, "transparent"]}
          style={{ padding: 20, width: Dimensions.get("screen").width }}
        > */}
          {/* <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontFamily: "raleway-bold", fontSize: 35 }}>
              Discover
            </Text>
            <Image
              source={require("./../../../assets/user.png")}
              style={{ width: 50, height: 50, borderRadius: 100 }}
            />
          </View> */}
          <View
            style={{
              display: "flex",
              marginTop: 55,
              marginLeft:29,
              flexDirection: "row",
              padding: 6,
              gap: 5,
              elevation: 0.7,
              alignItems: "center",
              backgroundColor: palette.white,
              borderRadius: 5,
            }}
          >
            <Ionicons name="search" size={24} color={palette.darkGrey} />
            <TextInput
              placeholder="Rechercher Lieux à visiter"
              placeholderTextColor={palette.grey}
              style={{ backgroundColor: palette.white, width: "80%",color:palette.black }}
            //   onChangeText={(value) => setSearchInput(value)}
            //   onSubmitEditing={() => setSearchText(searchInput)}
            />
          </View>
        {/* </LinearGradient> */}
      </View>
    )
}

export default SearchBar
