import React, { FC, useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, Modal } from 'react-native';
import GoogleMapFullScreen from '../../components/google-map-full-screen';
import SearchBar from '../../components/search-bar';
import PlaceList from '../../components/place-list';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { palette } from '../../theme/palette';
import { useSelector } from '../../redux/store';
import Entypo from 'react-native-vector-icons/Entypo';
import { styles } from './map-place-proximity-screen.style';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { color } from '../../theme';


const MapPlaceProximityScreen: FC = () => {
  const navigation = useNavigation<any>();
  // Simuler la récupération des données depuis le backend avec un useEffect
  const places = useSelector((state: any) => state.lieuProximity.lieux);
  const touslieux = useSelector((state: any) => state.lieuProximity.touslieux);
  const route = useRoute();
  // const {selected}:any = route.params;
  // console.log('route',selected);

  function goToForgotPassword() {
    try {
      navigation.navigate('Home');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }
  return (
    <View>
      <View style={{ position: 'absolute', zIndex: 20 }}> 
        
      <GoogleMapFullScreen/> 

       <View style={{ position: 'absolute', zIndex: 20, bottom: 58 }}>
        <PlaceList/>
        </View>
</View>
    </View>
  );
}

export default MapPlaceProximityScreen;