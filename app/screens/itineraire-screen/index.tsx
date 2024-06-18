import React, { FC, useEffect, useRef, useState } from 'react';
import { Image, Text, TextInput, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from '../../redux/store';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { palette } from '../../theme/palette';
import { styles } from './itineraire-screen.style';
import { MaskSymbol } from 'react-native-confirmation-code-field';
import PlaceList from '../../components/place-list';
import PlaceItem from '../../components/place-iteam';
import { TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Foundation from 'react-native-vector-icons/Foundation';
import SearchBar from '../../components/search-bar';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';

interface RouteStep {
    distance: number;
    duration: number;
    coordinate: { lat: number; lng: number };
    text: string;
}

interface TransportData {
    distance: string;
    time: string;
    coordinates: any[];
    steps: RouteStep[];
}
const GoogleMapFullScreen: FC = () => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const route = useRoute();

    const { lat, lng }: any = route.params;

    const mapRef = useRef<MapView>(null);
    const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number } | null>(null);

    

    const [mode, setMode] = useState<'car' | 'foot'>('car'); // État pour suivre le mode sélectionné
    console.log('mode',mode);

    const [modeState, setModeState] = useState<'car' | 'foot' |' '| null>(null); // State to track which mode icon is selected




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
            // Handle error (e.g., show error message)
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
                longitudeDelta: 0.211,
            });
        }
    }, [myLocation]);
    
    const origin = myLocation && { latitude: myLocation?.latitude, longitude: myLocation?.longitude } || null;
    console.log('origin',origin);

    const destination = { latitude: lat, longitude: lng };
    console.log('destination',destination);

    const [route2Coordinates, setRoute2Coordinates] = useState<{ latitude: number; longitude: number }[]>([]);
    const [steps2, set2Steps] = useState<any[]>([]);
    const [routeSteps, setRouteSteps] = useState([]);
    const [routeDetails, setRouteDetails] = useState({ distance: 0, time: 0 });

    const [route3Coordinates, setRoute3Coordinates] = useState<{ latitude: number; longitude: number }[]>([]);

    // const fetchRoute2 = async () => {
    //     try {
    //         if (!myLocation) return;


    //         const options = {
    //             method: 'GET',
    //             url: 'https://maptoolkit.p.rapidapi.com/route',
    //             params: {
    //                 points: `${myLocation.latitude},${myLocation.longitude}|${lat},${lng}`,
    //                 routeType: 'car'
    //             },
    //             headers: {
    //                 'X-RapidAPI-Key': '25627a5ea7msh9bb874bebb8039cp1b77c8jsn701bcb87d188',
    //                 'X-RapidAPI-Host': 'maptoolkit.p.rapidapi.com'
    //             }
    //         };

    //         const response = await axios.request(options);
    //         console.log("data option",response.data);

    //         const decodedPoints = decodePolyline(response.data.paths[0].points);
    //         setRoute2Coordinates(decodedPoints);

    //         const routeDistance = response.data.paths[0].distance;
    //         const routeTime = response.data.paths[0].time;
    //         console.log(`distance ${routeDistance} --------- routeTime ${routeTime}`);

    //         const routeSteps = response.data.paths[0].instructions.map((instruction: any) => ({
    //             distance: instruction.distance,
    //             duration: instruction.time,
    //             coordinate: {
    //                 lat: instruction.coordinate[0],
    //                 lng: instruction.coordinate[1],
    //             },
    //             text: instruction.text,
    //         }));

    //         set2Steps(routeSteps);
    //         setRouteSteps(routeSteps);
    //         setRouteDetails({ distance: routeDistance, time: routeTime });


         
    //         routeSteps.forEach((step: any, index: number) => {
    //             console.log(`Step ${index + 1}, distance ${step.distance} + text : ------- ${step.text} ------- start point:`, step.coordinate);
    //         });
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };


    const [transportData, setTransportData] = useState<{
        car: TransportData;
        foot: TransportData;
        bike: TransportData;
    }>({ car: { distance: "", time: "", coordinates: [], steps: [] }, foot: { distance: "", time: "", coordinates: [], steps: [] }, bike: { distance: "", time: "", coordinates: [], steps: [] } });
    const [showItemsScroll, setShowItemsScroll] = useState(false); // State to control visibility of the items scroll view

    const fetchRoute2 = async () => {
        try {
            if (!myLocation) return;

            const transportModes = ['car', 'foot', 'bike'];
            const newTransportData: any = {};

            for (const mode of transportModes) {
                const options = {
                    method: 'GET',
                    url: 'https://maptoolkit.p.rapidapi.com/route',
                    params: {
                        points: `${myLocation.latitude},${myLocation.longitude}|${lat},${lng}`,
                        routeType: mode
                    },
                    headers: {
                        // 25627a5ea7msh9bb874bebb8039cp1b77c8jsn701bcb87d188
                        // 01415b82femsh1b26d1277935fe6p1330d4jsn901a2b017ca6 //ca marche
                        // bb5a8d5a12msh3eb5873f0d1739bp1b20f7jsn6ed861cc2d7d
                        // c932817a55msh6dfef0b5d13d795p1c5c67jsn0403377ded39
                        'X-RapidAPI-Key': 'bb5a8d5a12msh3eb5873f0d1739bp1b20f7jsn6ed861cc2d7d',
                        'X-RapidAPI-Host': 'maptoolkit.p.rapidapi.com'
                    }
                };

                const response = await axios.request(options);
                console.log(`data for ${mode}`, response.data);

                const routeDistance = response.data.paths[0].distance;
                const routeTime = response.data.paths[0].time;
                console.log(`distance for ${mode} ${routeDistance} meters, time: ${routeTime} ms`);

                const decodedPoints = decodePolyline(response.data.paths[0].points);


                newTransportData[mode] = {
                    distance: (routeDistance / 1000).toFixed(2), // Convert meters to kilometers and fix to 2 decimal places
                    time: (routeTime / 1000).toFixed(2), // Convert milliseconds to seconds and fix to 2 decimal places
                    coordinates: decodedPoints,
                    steps: response.data.paths[0].instructions.map((instruction: any) => ({
                        distance: instruction.distance,
                        duration: instruction.time,
                        coordinate: {
                            lat: instruction.coordinate[0],
                            lng: instruction.coordinate[1],
                        },
                        text: instruction.text,
                    })),
                };

                 // Update route2Coordinates based on car steps
                // if (mode === 'car') {
                //     setRoute2Coordinates(newTransportData.car.coordinates)
                // } 

              
        
            }

            setTransportData(newTransportData);

            // Example logging for car mode steps
            newTransportData.foot.steps.forEach((step: any, index: number) => {
                // console.log(`Car Step ${index + 1}, distance ${step.distance} + text : ------- ${step.text} ------- start point:`, step.coordinate);     
            });
        } catch (error) {
            console.error(error);
        }
    };
    
   

    const decodePolyline = (polyline: string) => {
        let index = 0, len = polyline.length;
        let lat = 0, lng = 0;
        const coordinates: { latitude: number; longitude: number }[] = [];

        while (index < len) {
            let b, shift = 0, result = 0;
            do {
                b = polyline.charCodeAt(index++) - 63;
                result |= (b & 0x1f) << shift;
                shift += 5;
            } while (b >= 0x20);
            const deltaLat = ((result & 1) ? ~(result >> 1) : (result >> 1));
            lat += deltaLat;

            shift = 0;
            result = 0;
            do {
                b = polyline.charCodeAt(index++) - 63;
                result |= (b & 0x1f) << shift;
                shift += 5;
            } while (b >= 0x20);
            const deltaLng = ((result & 1) ? ~(result >> 1) : (result >> 1));
            lng += deltaLng;

            coordinates.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
        }

        return coordinates;
    };

    useEffect(() => {
        fetchRoute2();
    }, [myLocation, lat, lng]);

    if (!transportData) {
        return <Text style={{color:'black'}}>Loading...</Text>;
    }


    const handleBack = () => {
        navigation.goBack()    ;   
         console.log('Back button pressed');
    };


    // Fonction pour gérer l'action spécifique (exemple de fonctionnalité personnalisée)
    const handleFootMode = () => {
        setMode('foot');
        setModeState('foot');
        console.log('Foot mode button pressed');
    };

    // Fonction pour gérer l'action spécifique (exemple de fonctionnalité personnalisée)
    const handleCarMode = () => {
        setMode('car');
        setModeState('car');
        console.log('Car mode button pressed');
    };

    const handleFocusOnUser = () => {
        if (myLocation && mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: myLocation.latitude,
                longitude: myLocation.longitude,
                latitudeDelta: 0.00155555552,
                longitudeDelta: 0.00255555555551,
            });
            setShowItemsScroll(true);
        }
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
                <TouchableOpacity onPress={handleBack}>
                    <Ionicons name="arrow-back-outline" size={24} color={palette.black}  />
                </TouchableOpacity>
                </View>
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
                <TouchableOpacity onPress={handleFocusOnUser} >
                <Entypo name="direction" size={25} color={palette.black}/>
                </TouchableOpacity>
                </View>
                <View
                    style={{
                    display: "flex",
                    marginTop: 330,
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
                <TouchableOpacity onPress={handleFootMode}>
                    <Foundation name="foot" size={35} color={modeState === 'foot' ?  palette.colorProjet1 : palette.darkGrey} />
                </TouchableOpacity>
                </View>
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
                <TouchableOpacity onPress={handleCarMode}>
                    <FontAwesome5 name="car" size={30} color={modeState === 'car' ?  palette.colorProjet1 : palette.darkGrey} />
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
                    latitudeDelta: 0.12,
                    longitudeDelta: 0.41,
                }}
            >
                  
                  {origin && (
                    <Marker
                        coordinate={origin}
                        title="Votre position"
                        description="Vous êtes ici"
                    >
                        <Image source={require('../../../assets/images/avatarProfil.png')} style={{ width: 55, height: 50, marginBottom: 8 }} />
                    </Marker>
                )}
                <Marker coordinate={destination} title="Destination" />
                <Polyline
                        coordinates={transportData[mode].coordinates}
                        strokeColor={mode === 'car' ? '#00949F' : 'green'}
                        strokeWidth={5}
                    />

                {/* <Polyline
                    coordinates={route3Coordinates}
                    strokeColor="red"
                    strokeWidth={8}
                    lineDashPattern={[6, 10]}
                /> */}

                {/* {routeCoordinates.length !== 0 && (
                    <Polyline
                        coordinates={routeCoordinates}
                        strokeColor={palette.colorProjectBlue}
                        strokeWidth={6}
                    />
                )} */}
            </MapView>
         )}

        <View style={{ position: 'absolute', zIndex: 20, bottom: 40 }}>
            <PlaceItem place={{
                    nom: '',
                    adresse: '',
                    tarif: 0,
                    imagelieu: ''
                }}
                routeSteps={routeSteps}
                transportData={transportData} 
                mode={mode}   
                showItemsScroll={showItemsScroll}
                setShowItemsScroll={setShowItemsScroll} // Passez la fonction pour mettre à jour showItemsScrollView
                />
        </View>
        </View>     
    );
};
    
    export default GoogleMapFullScreen;
    