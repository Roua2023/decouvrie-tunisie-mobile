import React, { FC, useEffect, useRef, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import MapView, { Marker, Polygon } from 'react-native-maps';
import { palette } from '../../theme/palette';
import Geolocation from '@react-native-community/geolocation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { handleLieuProximity } from '../../redux/slices/lieu.slice';
import { useDispatch, useSelector } from '../../redux/store';
import { styles } from './google-map-view-section.style';
import { translate, translateText } from '../../i18n';

// Function to calculate the coordinates of the rectangle
const calculateRectangleCoordinates = (lat: number, lng: number) => {
    const marge = 0.05; // Adjustment for 1km
    const topLeft = { latitude: lat - marge, longitude: lng + marge };
    const topRight = { latitude: lat + marge, longitude: lng + marge };
    const bottomLeft = { latitude: lat + marge, longitude: lng - marge };
    const bottomRight = { latitude: lat - marge, longitude: lng - marge };
    console.log('rectangle', [topLeft, topRight, bottomLeft, bottomRight]);
    return [topLeft, topRight, bottomLeft, bottomRight];
};

// Function to send data to the backend
const sendDataToBackend = async (coords: any, dispatch: any) => {
    const [topLeft, topRight, bottomRight, bottomLeft] = coords;
    const data = {
        topLeft: { latitude: topLeft.latitude, longitude: topLeft.longitude },
        bottomRight: { latitude: bottomRight.latitude, longitude: bottomRight.longitude }
    };

    console.log('Data to be sent:', data);
    const response = await dispatch(handleLieuProximity(data));
    console.log('Response from backend:', response);
};

const GoogleMapView: FC<{ lat: number, lng: number }> = ({ lat, lng }) => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const mapRef = useRef<MapView>(null);
    const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number } | null>(null);
    const places = useSelector((state: any) => state.lieuProximity.lieux);

    useEffect(() => {
        const getLocation = async () => {
            try {
                const position: any = await new Promise((resolve, reject) => {
                    Geolocation.getCurrentPosition(
                        (pos) => resolve(pos),
                        (error) => reject(error)
                    );
                });
                console.log('position***************', position);
                const { latitude, longitude } = position.coords;
                setMyLocation({ latitude, longitude });
                const coords = calculateRectangleCoordinates(latitude, longitude);
                if (coords) {
                    sendDataToBackend(coords, dispatch);
                }
            } catch (error) {
                console.error('Error getting location:', error);
            }
        };
        getLocation();
    }, [dispatch]);

    useEffect(() => {
        if (myLocation && mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: myLocation.latitude,
                longitude: myLocation.longitude,
                latitudeDelta: 0.12,
                longitudeDelta: 0.41,
            });
            navigation.navigate("Home", { lat: myLocation.latitude, lng: myLocation.longitude });
        }
    }, [myLocation]);

    function goToForgotPassword() {
        try {
            navigation.navigate('mapPlaceProximity');
        } catch (error) {
            console.error('Navigation error:', error);
        }
    }

    const translatedTitle = translate('votrePosition') || 'votre position';
    const translatedDescription = translate('vousEtesIci') || 'Vous êtes ici';

    if (!myLocation) {
        return <View><Text>Loading...</Text></View>;
    }

    return (
        <View style={{ padding: 15 }}>
            <View style={{ }}>
                <Text style={styles.title}>
                    {translate('principauxLieuxAproximité')}
                </Text>
            </View>
            <View style={{ borderRadius: 30, overflow: 'hidden', marginTop: 15 }}>
                <MapView
                    style={styles.map}
                    ref={mapRef}
                    showsUserLocation={true}
                    initialRegion={{
                        latitude: myLocation.latitude,
                        longitude: myLocation.longitude,
                        latitudeDelta: 0.12,
                        longitudeDelta: 0.41,
                    }}
                >
                    <Marker
                        coordinate={{ latitude: myLocation.latitude, longitude: myLocation.longitude }}
                        title={translatedTitle}
                        description={translatedDescription}
                    >
                        <Image source={require('../../../assets/images/avatarProfil.png')} style={{ width: 55, height: 50, marginBottom: 8 }} />
                    </Marker>
                    {places?.map((place: any, index: number) => (
                        <Marker
                            key={index}
                            coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                            title={place.nom}
                            // title={translatedNames[index] || place.nom} 
                            // description="How are you!"
                        />
                    ))}
                </MapView>
            </View>
            <TouchableOpacity
                style={{ position: 'absolute', bottom: 20, right: 20, backgroundColor: 'rgba(0, 0, 0, 0.5)', padding: 10, borderRadius: 10 }}
                onPress={goToForgotPassword}
            >
                <MaterialIcons name="zoom-out-map" size={7 * 3} color={palette.white} />
            </TouchableOpacity>
        </View>
    );
};

export default GoogleMapView;