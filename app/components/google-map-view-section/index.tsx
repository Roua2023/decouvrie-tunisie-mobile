import React, { FC, useEffect, useRef, useState } from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps'; // Importez Circle depuis react-native-maps
import { palette } from '../../theme/palette';
import Geolocation from '@react-native-community/geolocation';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { handleLieuProximity } from '../../redux/slices/lieu.slice';
import { useDispatch, useSelector } from 'react-redux';
import { styles } from './google-map-view-section.style'; 

const GoogleMapView: FC = () => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const mapRef = useRef<MapView>(null);
    const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number }>({ latitude: 0, longitude: 0 });
    const places = useSelector((state: any) => state.lieuProximity.lieux);

    useEffect(() => {
        const getLocation = async () => {
            try {
                const position:any = await new Promise((resolve, reject) => {
                    Geolocation.getCurrentPosition(
                        (pos) => resolve(pos),
                        (error) => reject(error)
                    );
                });
                const { latitude, longitude } = position.coords;
                setMyLocation({ latitude, longitude });
                const numPoints = 100; // Nombre de points pour définir le cercle
                const coords = calculateCircleCoordinates(latitude, longitude, 1, numPoints); // Rayon de 1 km
                if(coords){
                    sendDataToBackend(coords, dispatch);
                }
            } catch (error) {
                console.error('Error getting location:', error);
            }
        };
        getLocation();
    }, [dispatch]);

    useEffect(() => {
        if (mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: myLocation.latitude,
                longitude: myLocation.longitude,
                latitudeDelta: 0.03,
                longitudeDelta: 0.03,
            });
        }
    }, [myLocation]);

    const calculateCircleCoordinates = (lat: number, lng: number, radiusInKm: number, numPoints: number) => {
        const earthRadius = 6371; // Rayon de la Terre en kilomètres
        const centerLat = lat * Math.PI / 180; // Convertir la latitude en radians
        const centerLng = lng * Math.PI / 180; // Convertir la longitude en radians
        const deltaAngle = (2 * Math.PI) / numPoints; // Angle entre chaque point
    
        const circleCoordinates = [];
    
        for (let i = 0; i < numPoints; i++) {
            const angle = deltaAngle * i;
            const offsetX = radiusInKm / earthRadius * Math.cos(angle); // Décalage en longitude
            const offsetY = radiusInKm / earthRadius * Math.sin(angle); // Décalage en latitude
            const newX = centerLng + offsetX; // Nouvelle longitude
            const newY = centerLat + offsetY; // Nouvelle latitude
    
            // Convertir les coordonnées en degrés
            const newLng = newX * 180 / Math.PI;
            const newLat = newY * 180 / Math.PI;
    
            circleCoordinates.push({ latitude: newLat, longitude: newLng });
        }
    
        // Ajoutez le premier point à la fin pour fermer le cercle
        circleCoordinates.push(circleCoordinates[0]);
    
        return circleCoordinates;
    };
    

    const sendDataToBackend = async (coords: any, dispatch: any) => {
        // Envoyez les données au backend
        const [topLeft, topRight, bottomRight, bottomLeft] = coords;
        const data = {
            topLeft: { latitude: topLeft.latitude, longitude: topLeft.longitude },
            bottomRight: { latitude: bottomRight.latitude, longitude: bottomRight.longitude }
        };

        console.log('Data to be sent:', data);
        const response = await dispatch(handleLieuProximity(data));
        console.log('Response from backend:', response);
    };

    function goToForgotPassword() {
        try {
            navigation.navigate('detailsLieu');
        } catch (error) {
            console.error('Navigation error:', error);
        }
    }
    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                ref={mapRef}
                showsUserLocation={true}
                initialRegion={{
                    latitude: myLocation.latitude,
                    longitude: myLocation.longitude,
                    latitudeDelta: 0.03,
                    longitudeDelta: 0.03,
                }}
            >
                {/* Marqueur pour la position de l'utilisateur */}
                <Marker
                    coordinate={{ latitude: myLocation.latitude, longitude: myLocation.longitude }}
                    title="Votre position"
                    description="Vous êtes ici"
                >
                    <Image source={require('../../../assets/images/avatarProfil.png')} style={styles.markerImage} />
                </Marker>
                {/* Cercle représentant la zone de proximité */}
                <Circle
                    center={{ latitude: myLocation.latitude, longitude: myLocation.longitude }}
                    radius={1000} // Rayon en mètres (1 km)
                    fillColor="rgba(135, 206, 235, 0.5)" // Couleur de remplissage
                    strokeColor="rgba(135, 206, 235, 0.5)" // Couleur de la bordure
                />
                {/* Marqueurs pour les lieux à proximité */}
                {places && places.length > 0 && places.map((place:any, index:number) => (
                    <Marker
                        key={index}
                        coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                        title={place.name}
                    >
                        <Image source={require('../../../assets/images/logo333.png')} style={styles.markerImage} />
                    </Marker>
                ))}
            </MapView>
            {/* Bouton pour afficher les détails du lieu */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={goToForgotPassword}>
                    <FontAwesome5 name="place-of-worship" size={7 * 3} color={palette.white} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default GoogleMapView;
