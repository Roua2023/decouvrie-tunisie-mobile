import React, { FC } from 'react'
import { Text, View } from 'react-native'
import GoogleMapFullScreen from '../../components/google-map-full-screen';
import SearchBar from '../../components/search-bar'
// import PlaceIteam from '../../components/place-iteam';
import PlaceList from '../../components/place-list';

const MapPlaceProximityScreen: FC = () => {
    return (
      <View>
      <View style={{position:'absolute',zIndex:20}}>
        {/* <SearchBar setSearchText={(value)=>GetNearBySearchPlace(value)} /> */}
        <SearchBar/>
      </View>
   
      <GoogleMapFullScreen />
      <View style={{position:'absolute',zIndex:20,bottom:70}}>
        {/* <BusinessList placeList={placeList} /> */}
        <PlaceList/>
      </View>
      {/* <PlaceList/> */}
     
    </View>
    )
}

export default MapPlaceProximityScreen
