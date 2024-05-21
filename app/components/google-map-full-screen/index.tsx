import React, { FC, useEffect, useRef, useState } from 'react'
import { 
    Text, 
    View ,
    Button,
    Platform,
    TouchableOpacity,
    Alert,
    Image,
} from 'react-native';
import {screenWidth, styles} from './google-map-full-screen.style';
import MapView, { Marker } from 'react-native-maps'
import { palette } from '../../theme/palette';
import Geolocation from '@react-native-community/geolocation';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';


const GoogleMapFullScreen: FC = (  ) => {
    const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number }>({
        latitude: 37,
        longitude: 10,});
    const mapRef = useRef<MapView>(null);

    const [places, setPlaces] = useState<{ name: string; latitude: number; longitude: number }[]>([
        { name: 'Place A', latitude: 37.01, longitude: 10.1 },
        { name: 'Place B', latitude: 37.02, longitude: 10.2 },
        { name: 'Place C', latitude: 37.08, longitude: 10.2 },
        { name: 'Place D', latitude: 37.04, longitude: 10.4 },
    ]);

    useEffect(() => {
        Geolocation.getCurrentPosition(
            (pos) => {
              console.log('pos',pos);
              setMyLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
          }
        );
    }, []);

    return (
        <View style={{  overflow: 'hidden' }}>
            <MapView
                style={styles.map}
                ref={mapRef}
                showsUserLocation={true}
                initialRegion={{
                    latitude: myLocation.latitude,
                    longitude: myLocation.longitude,
                    latitudeDelta: 0.9,
                    longitudeDelta: 0.9,
                }}
            >
            <Marker
                coordinate={{ latitude: myLocation.latitude, longitude: myLocation.longitude }}
                title="Votre position"
                description="Vous êtes ici"
            >
                <Image source={require('../../../assets/images/avatarProfil.png')} style={{ width: 55, height: 50,marginBottom:8 }} />
            </Marker>
            {places.map((place, index) => (
                    <Marker
                        key={index}
                        coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                        title={place.name}
                    >
                    <Image source={require('../../../assets/images/logo333.png')} style={{ width: 40, height: 40 }} />
                    </Marker>
                    
                ))}
            </MapView>
        </View>             
    )
}

export default GoogleMapFullScreen;


