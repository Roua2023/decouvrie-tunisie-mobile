import React, { FC, useEffect, useRef, useState } from 'react';
import { Text, View, Image, ScrollView, TouchableOpacity, Button, Modal } from 'react-native';
import { palette } from '../../theme/palette';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { screenWidth, styles } from './place-iteam.style';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MapView from 'react-native-maps';
import { translate } from '../../i18n';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Slider from '@react-native-community/slider';
import { useProgress } from 'react-native-track-player';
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
interface PlaceItemProps {
    place: { nom: string; adresse: string; tarif: number; imagelieu: string };
    routeSteps: { distance: number; duration: number; coordinate: { lat: number; lng: number }; text: string }[];
    // distance: number;
    // time: number;
    transportData: {
        car: TransportData;
        foot: TransportData;
    };
    mode: 'car' | 'foot'; // Ajouter le type de mode ici
    showItemsScroll: boolean;
    setShowItemsScroll: (value: boolean) => void; // Définissez le type de la fonction pour mettre à jour showItemsScrollView
}

const PlaceItem: FC<PlaceItemProps> = ({ place, routeSteps, transportData, mode, showItemsScroll, setShowItemsScroll }) => {

    const progress = useProgress();
    console.log('car data route',transportData.car.steps)
    const lat =36.8651;
    const lng  =10.25388;

    const items = [
        { nom:`${translate('voiture')}`,uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSknLCXRUuWP8o80DnlYdKmpzKi31pe7DZUJN4_wtZhFQ&s", distance: `${transportData.car.distance}` },
        { nom: `${translate('pied')}`,uri: "https://static.thenounproject.com/png/5101-200.png", distance: `${transportData.foot.distance}` },
    ];

    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [rating, setRating] = useState(0);
    const [showItemsScrollView, setShowItemsScrollView] = useState(false); // State to control visibility of the items scroll view
    
    const toggleItemsScrollView = () => {
        setShowItemsScrollView(!showItemsScrollView);
        if (showItemsScroll){
            setShowItemsScroll(!showItemsScroll);
        }

    };
    
    // const mapViewRef = useRef<MapView>(null);

    // const zoomToLocation = () => {
    //     if (mapViewRef.current) {
    //         mapViewRef.current.animateToRegion({
    //             latitude: PLACE_LATITUDE,
    //             longitude: PLACE_LONGITUDE,
    //             latitudeDelta: 0.05, // Ajustez la latitudeDelta pour le niveau de zoom souhaité
    //             longitudeDelta: 0.05, // Ajustez la longitudeDelta pour le niveau de zoom souhaité
    //         });
    //     }
    // };


    useEffect(() => {
        (async () => {
            
            setUserLocation({ lat: lat, lng: lng });
        })();
    }, []);

    // useEffect(() => {
    //     if (userLocation && transportData.car.steps.length > 0) {
    //         const nextStepIndex = transportData.car.steps.findIndex(step => {
    //             return userLocation.lat <= step.coordinate.lat && userLocation.lng <= step.coordinate.lng;
    //         });
    //         setCurrentStepIndex(nextStepIndex === -1 ? 0 : nextStepIndex);
    //     }
    // }, [userLocation, transportData.car.steps]);

    useEffect(() => {
        if (userLocation && transportData.car.steps.length > 0) {
            const nextStepIndex = transportData.car.steps.findIndex((step, index) => {
                const nextStep = transportData.car.steps[index + 1];
                if (nextStep) {
                    return (
                        userLocation.lat >= step.coordinate.lat && userLocation.lat <= nextStep.coordinate.lat &&
                        userLocation.lng >= step.coordinate.lng && userLocation.lng <= nextStep.coordinate.lng
                    );
                }
                return false;
            });
            setCurrentStepIndex(nextStepIndex === -1 ? 0 : nextStepIndex);
        }
        if (userLocation && transportData.foot.steps.length > 0) {
            const nextStepIndex = transportData.foot.steps.findIndex((step, index) => {
                const nextStep = transportData.foot.steps[index + 1];
                if (nextStep) {
                    return (
                        userLocation.lat >= step.coordinate.lat && userLocation.lat <= nextStep.coordinate.lat &&
                        userLocation.lng >= step.coordinate.lng && userLocation.lng <= nextStep.coordinate.lng
                    );
                }
                return false;
            });
            setCurrentStepIndex(nextStepIndex === -1 ? 0 : nextStepIndex);
        }
    }, [userLocation, transportData.car.steps]);


    const currentAndNextStep = (steps: RouteStep[], index: number) => {
        const currentStep = steps[index];
        const nextStep = steps[index + 1];
        return [currentStep, nextStep].filter(Boolean);
    };

    const formatDuration = (duration: number) => {
        const hours = Math.floor(duration / 3600);
        const minutes = Math.floor((duration % 3600) / 60);
        const seconds = duration % 60;

        const hoursDisplay = hours > 0 ? `${hours}h ` : '';
        const minutesDisplay = minutes > 0 ? `${minutes} min` : '';
        const secondsDisplay = seconds > 0 ? `${seconds} sec` : '';

        return `${secondsDisplay}`.trim();
    };

    const formatDistance = (distance: number) => {
        if (distance >= 1000) {
            return `${(distance / 1000).toFixed(3)} km`;
        } else {
            return `${distance.toFixed(0)} metre`;
        }
    };

    const getIcon = (text: string) => {
        if (text.includes('Continue')) {
            return <MaterialIcons name="north" size={25} color={palette.colorProjet1} style={{ margin: 5,textAlign:'center', }}/>;
        } else if (text.includes('left')) {
            return <FontAwesome6 name="circle-arrow-left" size={25} color={palette.colorProjet1}style={{ margin: 5,textAlign:'center', }} />;
        } else if (text.includes('right')) {
            return <FontAwesome6 name="diamond-turn-right" size={25} color={palette.colorProjet1} style={{ margin: 5,textAlign:'center', }}/>;
        } else if (text.includes('roundabout, take exit 1')) {
            return <MaterialIcons name="roundabout-left" size={25} color={palette.colorProjet1} style={{ margin: 5,textAlign:'center', }}/>;
        } else if (text.includes('roundabout, take exit 2')) {
            return <MaterialIcons name="roundabout-right" size={25} color={palette.colorProjet1} style={{ margin: 5,textAlign:'center', }}/>;
        } else {
            return <MaterialIcons name="route" size={25} color={palette.colorProjet1} style={{ margin: 10 }} />;
        }
    };
    
    
    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} style={styles.verticalScrollContainer}>

            {showItemsScrollView || showItemsScroll ? (
                <><ScrollView horizontal showsVerticalScrollIndicator={false} style={styles.scrollContainer2}>
                        <View style={styles.descControls}>
                            <TouchableOpacity>
                                <Ionicons
                                    name="play-skip-back-outline"
                                    size={35}
                                    color={palette.colorProjet1}
                                    style={{ marginTop: 20 }} />
                            </TouchableOpacity>

                            <TouchableOpacity>
                                <Ionicons
                                    name='play-circle'
                                    size={70}
                                    color={palette.colorProjet1} />
                            </TouchableOpacity>

                            <TouchableOpacity>
                                <Ionicons
                                    name="play-skip-forward-outline"
                                    size={35}
                                    color={palette.colorProjet1}
                                    style={{ marginTop: 20 }} />
                            </TouchableOpacity>

                        </View>

                    </ScrollView>
                        {mode === 'car' && (
                            <View style={[styles.placeRating2,styles.descControls2]}>
                                {/* <MaterialIcons name="directions-car" size={25} color={palette.colorProjetOrange} style={{ margin: 10 }} /> */}
                                {currentAndNextStep(transportData.car.steps, currentStepIndex).map((step, index) => (
                                    <View key={index} style={{backgroundColor:'white',width:140,marginLeft:15,marginBottom:5}}>
                                          {getIcon(step.text)}
                                        <Text style={{ color: palette.black, fontSize: 15, textAlign:'center' }}>{step.text}</Text>
                                        <Text style={{ color: palette.colorProject,textAlign:'center', fontSize: 15}}>
                                        {formatDuration(step.duration)}
                                        </Text>
                                        <Text style={{ color: palette.colorProject, fontSize: 15,textAlign:'center' }}>
                                        {formatDistance(step.distance)}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        {mode === 'foot' && (
                            <View style={[styles.placeRating2,styles.descControls2]}>
                                {/* <MaterialIcons name="directions-car" size={25} color={palette.colorProjetOrange} style={{ margin: 10 }} /> */}
                                {currentAndNextStep(transportData.foot.steps, currentStepIndex).map((step, index) => (
                                    <View key={index} style={{backgroundColor:'white',width:140,marginLeft:15,marginBottom:5}}>
                                          {getIcon(step.text)}
                                        <Text style={{ color: palette.black, fontSize: 15, textAlign:'center' }}>{step.text}</Text>
                                        <Text style={{ color: palette.colorProject,textAlign:'center', fontSize: 15}}>
                                        {formatDuration(step.duration)}
                                        </Text>
                                        <Text style={{ color: palette.colorProject, fontSize: 15,textAlign:'center' }}>
                                        {formatDistance(step.distance)}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    <TouchableOpacity
                    // onPress={scrollToStartButton}
                    onPress={toggleItemsScrollView}
                    style={{
                        // position: 'absolute',
                        backgroundColor: palette.colorProjet1,
                        padding: 10,
                        bottom: 10,
                        width:325,
                        marginHorizontal: 1,
                        borderRadius: 15,
                        flexDirection: "row",
                        justifyContent: "center",
                    }}
                >
                        <Entypo name="direction" size={25} color={palette.white} style={{marginLeft:20}} />
                
                    <Text
                        style={{
                            color: palette.white,
                            fontSize: 20,
                            fontWeight: "bold",
                            marginRight: 25,
                            marginLeft: 10,
                        }}
                    >
                    Quitter
                    </Text>
                </TouchableOpacity>
                </>
                ) : (
                    <>
                <ScrollView horizontal showsVerticalScrollIndicator={false} style={styles.scrollContainer}>
                    {items.map((item, index) => (
                        <View key={index} style={styles.itemContainer}>
                            <Image
                                source={{ uri: item.uri }}
                                style={styles.image}
                            />
                            <Text numberOfLines={2} style={styles.placeName}>
                                {item.nom}
                            </Text>
                            <Text numberOfLines={2} style={styles.placeAddress}>
                                {item.distance} {translate('km')}
                                {/* {`${formatDistance(parseFloat(item.distance))}`}  */}
                            </Text>
                            {/* <View style={styles.placeRating}>
                                <AntDesign name="star" size={20} color={palette.colorProjetOrange} />
                                <Text style={{ color: palette.black }}>{place.tarif}</Text>
                            </View> */}
                            
                        </View>
                    ))}

             
                    
                </ScrollView>
                <TouchableOpacity
                    // onPress={scrollToStartButton}
                    onPress={toggleItemsScrollView}
                    style={{
                        // position: 'absolute',
                        backgroundColor: palette.colorProjet1,
                        padding: 10,
                        bottom: 10,
                        width:325,
                        marginHorizontal: 1,
                        borderRadius: 15,
                        flexDirection: "row",
                        justifyContent: "center",
                    }}
                >
                        <Entypo name="direction" size={25} color={palette.white} style={{marginLeft:20}} />
                
                    <Text
                        style={{
                            color: palette.white,
                            fontSize: 20,
                            fontWeight: "bold",
                            marginRight: 25,
                            marginLeft: 10,
                        }}
                    >
                    {translate('commencé')}
                    </Text>
                </TouchableOpacity>
              
                <View style={{borderBottomColor: palette.colorProject, borderBottomWidth: 1}}></View>
                <View style={{borderBottomColor: palette.colorProject, borderBottomWidth: 1, marginTop:10}}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={{ color: palette.black, fontSize: 20, marginBottom: 10 }}> 
                            {translate('étapes')}{mode}
                        </Text>
                    </View>
                </View>
                {/* {transportData.foot.steps.map((step, index) => (
                    <View key={index} style={styles.placeRating}>
                        <MaterialIcons name="north" size={25} color={palette.colorProjetOrange} style={{ margin: 10 }} />
                        <Text style={{ color: palette.black, fontSize: 15 }}>
                            {step.text}
                        </Text>
                    </View>
                ))} */}

                    {/* Affichage des étapes en fonction du mode */}
                    {mode === 'foot' && (
                                transportData.foot.steps.map((step, index) => (
                                    <View key={index} style={styles.placeRating}>
                                        {getIcon(step.text)}
                                        <Text style={{ color: palette.black, fontSize: 15 }}>
                                            {step.text}
                                        </Text>
                                    </View>
                                ))
                            )}
                            {mode === 'car' && (
                                transportData.car.steps.map((step, index) => (
                                    <View key={index} style={styles.placeRating}>
                                      {getIcon(step.text)}
                                        <Text style={{ color: palette.black, fontSize: 15 }}>
                                            {step.text}
                                        </Text>
                                    </View>
                                ))
                            )}
                            {/* Ajouter le mode vélo si nécessaire */}
                            {/* <Button title={translate('quitter') || 'Quitter'} onPress={() => setModalVisible(false)} color={palette.colorProjectBlue} /> */}

                {/* <View style={styles.placeRating}>
                    <FontAwesome6 name="diamond-turn-right" size={25} color={palette.colorProjetOrange} style={{margin:10}}/>
                    <Text style={{ color: palette.black , fontSize:20}}>
                    {translate('tourner')} Right
                    </Text>
                </View>
                <View style={styles.placeRating}>
                    <FontAwesome6 name="circle-arrow-left" size={25} color={palette.colorProjetOrange} style={{margin:10}}/>
                    <Text style={{ color: palette.black , fontSize:20}}>
                    {translate('tourner')} Left
                    </Text>
                </View>
                <View style={styles.placeRating}>
                    <MaterialIcons name="north" size={25} color={palette.colorProjetOrange} style={{margin:10}}/>
                    <Text style={{ color: palette.black , fontSize:20}}>
                    {translate('prenezLaRampe')}
                    </Text>
                </View> */}

</>
                )}
            </ScrollView>

           
            <Modal visible={isModalVisible} animationType="slide" transparent>
                <View style={styles.centeredView}>
                <View style={styles.modalContent}>
                    <Text style={styles.title}>{translate('model')}</Text>
                    {/* <StarRating
                    disabled={false}
                    maxStars={5}
                    rating={rating}
                    selectedStar={(rating) => setRating(rating)}
                    fullStarColor={'gold'}
                    starSize={40}
                    animation="rotate"
                    /> */}
                    <Text style={styles.evaluationText}>Hello</Text>
                    <Button title={translate('quitter') || 'Quitter'}  onPress={() => setModalVisible(false)} color={palette.colorProject}/>
                    </View>
                </View>
            </Modal>

         
        </View>

    );
};

export default PlaceItem;