import React, { FC, useEffect, useRef, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { styles } from './google-map-full-screen.style';
import Geolocation from '@react-native-community/geolocation';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from '../../redux/store';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { palette } from '../../theme/palette';
import { handleHoraireByLieuId } from '../../redux/slices/horaireByLieuId.slice';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Function to calculate haversine distance between two coordinates
const haversineDistance = (coords1: any, coords2: any) => {
    const toRad = (x: number) => (x * Math.PI) / 180;
    const R = 6371; // Radius of the Earth in kilometers

    const dLat = toRad(coords2.latitude - coords1.latitude);
    const dLon = toRad(coords2.longitude - coords1.longitude);
    const lat1 = toRad(coords1.latitude);
    const lat2 = toRad(coords2.latitude);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
};

const GoogleMapFullScreen: FC = () => {

    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const mapRef = useRef<MapView>(null);
    const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number } | null>(null);
    // const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number }>({ latitude: 37, longitude: 10 });
    const [routeCoordinates, setRouteCoordinates] = useState([]);
    // const [selectedPlaces, setSelectedPlaces] = useState<any[]>([]);
    const selectedPlaces = useSelector((state: any) => state.lieuProximity.selectedPlaces);
    console.log('selected place : ======== ',selectedPlaces)

    const getLocation = async () => {
        try {
            const position: any = await new Promise((resolve, reject) => {
                Geolocation.getCurrentPosition(
                    (pos) => resolve(pos),
                    (error) => reject(error)
                );
            });
            const { latitude, longitude } = position.coords;
            setMyLocation({ latitude, longitude });
        } catch (error) {
            console.error('Error getting location:', error);
        }
    };

    useEffect(() => {
        getLocation();
    }, []);
    
    useEffect(() => {
        if (myLocation && mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: myLocation.latitude,
                longitude: myLocation.longitude,
                latitudeDelta: 0.122,
                longitudeDelta: 0.321,
            });
        }
    }, [myLocation]);

    const horaire = useSelector((state: any) => state.horaireByLieuId.horaires);
    const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
    const jourActuel = jours[new Date().getDay()];
    console.log("-------------------------",horaire)
    const [horaireActuel, setHoraireActuel] = useState<{ [idLieu: string]: any[] }>({});

    useEffect(() => {
        if (selectedPlaces.length > 0) {
            selectedPlaces.forEach((place: any) => {
                console.log(`Fetching schedule for place id: ${place.id}`);
                dispatch(handleHoraireByLieuId(place.id));
            });
        }
    }, [dispatch, selectedPlaces]);

 
    


    const sortStopsByDistance = (stopsArray: any[], initialLocation: { latitude: number; longitude: number }) => {
        const sortedStops = [];
        let currentLocation = initialLocation;

        while (stopsArray.length > 0) {
            // Calculate distances from the current location to all stops
            const distances = stopsArray.map((stop) => ({
                stop,
                distance: haversineDistance(currentLocation, stop)
            }));
            // affichage
            // distances.forEach((item, index) => {
            //     console.log(`stop ${index}: ${JSON.stringify(item.stop)} ------ ${item.distance.toFixed(2)} km`);
            // });

            // Find the nearest stop
            distances.sort((a, b) => a.distance - b.distance);
            const nearestStop = distances[0].stop;
            // console.log('find the nearest stop',nearestStop)

            // Add the nearest stop to the sorted list
            sortedStops.push(nearestStop);

            // Remove the nearest stop from the original list
            stopsArray = stopsArray.filter(stop => stop !== nearestStop);
            // console.log('stopsArray',stopsArray)

            // Update the current location to the nearest stop
            currentLocation = nearestStop;
            // console.log('currentLocation',currentLocation)

        }

        return sortedStops;
    };

    let stopsArray = myLocation ? [
        { latitude: myLocation.latitude, longitude: myLocation.longitude },
        ...selectedPlaces.map((place: any) => ({
            latitude: place.latitude,
            longitude: place.longitude,
        }))
    ] : [];

    if (myLocation) {
        stopsArray = sortStopsByDistance(stopsArray, { latitude: myLocation.latitude, longitude: myLocation.longitude });
    }
    const stops = stopsArray.map(stop => `${stop.latitude},${stop.longitude}`).join(';');
    // console.log(`table distance : --------  ${stops}`);

    
    useEffect(() => {
        const fetchRoute = async () => {
            try {
                // const options = {
                //     method: 'GET',
                //     url: 'https://trueway-directions2.p.rapidapi.com/FindDrivingRoute',
                //     params: { stops: stops },
                //     headers: {
                //         'X-RapidAPI-Key': '25627a5ea7msh9bb874bebb8039cp1b77c8jsn701bcb87d188',
                //         'X-RapidAPI-Host': 'trueway-directions2.p.rapidapi.com'
                //       }
                // };
                // const response = await axios.request(options);
                // const coordinates = response.data.route.geometry.coordinates.map((coord: [number, number]) => ({
                //     latitude: coord[0],
                //     longitude: coord[1],
                // }));
                // setRouteCoordinates(coordinates);
            } catch (error) {
                console.error('Error fetching route:', error);
            }
        };
        fetchRoute();
    }, [stops]);
    
    const findPlaceByCoordinates = (latitude: any, longitude: any) => {
        return selectedPlaces.find((place: { latitude: any; longitude: any; }) => place.latitude === latitude && place.longitude === longitude);
    };



    return (
        <View style={{ overflow: 'hidden' }}>
             <View style={{ position: 'absolute', zIndex: 20 }}> 
                <View
                    style={{
                        display: "flex",
                        marginTop: 15,
                        marginLeft:10,
                        flexDirection: "row",
                        padding: 6,
                        gap: 5,
                        elevation: 0.7,
                        alignItems: "center",
                        backgroundColor: palette.white,
                        borderRadius: 5,
                    }}
                >
                <TouchableOpacity   onPress={() => navigation.navigate("Home")}>
                    <Ionicons name="arrow-back-outline" size={24} color={palette.black}  />
                </TouchableOpacity>
                </View>
              
            </View> 
         {myLocation && (   
            <MapView
                style={styles.map}
                ref={mapRef}
                showsUserLocation={true}
                initialRegion={{
                    latitude: myLocation.latitude,
                    longitude: myLocation.longitude,
                    latitudeDelta: 0.122,
                    longitudeDelta: 0.321,
                }}
            >
                <Marker
                        coordinate={{ latitude: myLocation.latitude, longitude: myLocation.longitude }}
                        title={'Votre position'}
                        description={'Salut'}
                >
                        <Image source={require('../../../assets/images/avatarProfil.png')} style={{ width: 55, height: 50, marginBottom: 8 }} />
                </Marker>

                {/* {selectedPlaces && stopsArray.map((stop, index) => (
                    <Marker
                        key={index}
                        coordinate={{ latitude: stop.latitude, longitude: stop.longitude }}
                        title={`stop ${index}`}
                        description={selectedPlaces && selectedPlaces[stop].nom}
                    />
                ))} */}

    {selectedPlaces && stopsArray.map((stop, index) => {
        const place = findPlaceByCoordinates(stop.latitude, stop.longitude);
        if (place) {
            return (
                <Marker
                    key={index}
                    coordinate={{ latitude: stop.latitude, longitude: stop.longitude }}
                    title={`stop ${index}`}
                    description={place.nom}
                />
            );
        } else {
            return null; // Handle case where place is not found
        }
    })}
    
                {routeCoordinates.length !== 0 && (
                    <Polyline
                        coordinates={routeCoordinates}
                        strokeColor={palette.colorProject}
                        strokeWidth={6}
                    />
                )}
            </MapView>
         )}
        </View>
    );
    };
    
    export default GoogleMapFullScreen;