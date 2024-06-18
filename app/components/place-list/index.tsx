import React, { FC, useEffect, useState } from 'react';
import { Alert, Dimensions, FlatList, Image, Modal, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { palette } from '../../theme/palette';
import PlaceItem from '../place-iteam';
import Entypo from 'react-native-vector-icons/Entypo';
import { styles } from './place-list.style';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { dispatch, useSelector } from '../../redux/store';
import { recupererListeLieux, setSelectedPlaces } from '../../redux/slices/lieu.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { translate } from '../../i18n';

const PlaceList: FC = () => {
    const navigation = useNavigation<any>();
    const selectedPlaces = useSelector((state: any) => state.lieuProximity.selectedPlaces);
    const [searchInput, setSearchInput] = useState('');
    const [showLangModal, setShowLangModal] = useState(false);

    const toggleLangModal = () => {
        setShowLangModal(!showLangModal);
    };

    const touslieux = useSelector((state: any) => state.lieuProximity.touslieux);

    useEffect(() => {
        dispatch(recupererListeLieux());
    }, [dispatch]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', () => {
            dispatch(setSelectedPlaces([]));
        });

        return unsubscribe;
    }, []);

    const handleSelectPlace = (place: any) => {
        if (selectedPlaces.length >= 5) {
            Alert.alert('Alert', 'You can select up to five places.');
            return;
        }

        const updatedPlaces = selectedPlaces.some((p: any) => p.nom === place.nom)
            ? selectedPlaces.filter((p: any) => p.nom !== place.nom)
            : [...selectedPlaces, place];

        dispatch(setSelectedPlaces(updatedPlaces));
    };

    const filteredPlaces = touslieux ? touslieux.filter((place: { nom: string; }) =>
        place.nom.toLowerCase().includes(searchInput.toLowerCase())
    ) : [];

    async function onApply() {
        try {
            const selectedPlacesJSON = JSON.stringify(selectedPlaces);
            await AsyncStorage.setItem('selectedPlaces', selectedPlacesJSON);
            // console.log('Selected Places stored successfully', selectedPlacesJSON);
            setShowLangModal(false);
        } catch (error) {
            console.error('Error storing selected places:', error);
        }
    }


    const handleCancel = () => {
        dispatch(setSelectedPlaces([]));

        // Remove selectedPlaces item from AsyncStorage
        AsyncStorage.removeItem('selectedPlaces')
            .then(() => {
                setShowLangModal(false);
            })
            .catch(error => {
                console.error('Error clearing selected places:', error);
            });
    };

    const search = translate('rechercher') || 'Search Places to visit';

    return (
        <View>
            <LinearGradient
                colors={["transparent", palette.white]}
                style={{ padding: 0, width: Dimensions.get("screen").width }}
            >
            </LinearGradient>

            <Modal
                animationType="slide"
                transparent={true}
                visible={showLangModal}
                onRequestClose={() => {
                    setShowLangModal(false);
                }}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.title}>{translate('cocher')}</Text>

                        <View
                            style={{
                                display: "flex",
                                marginTop: 20,
                                marginLeft: 2,
                                marginBottom: 20,
                                flexDirection: "row",
                                padding: 6,
                                gap: 5,
                                elevation: 0.7,
                                alignItems: "center",
                                backgroundColor: palette.white,
                                borderRadius: 20,
                                borderWidth: 0.75,
                                width: 300,
                            }}
                        >
                            <Ionicons name="search" size={24} color={palette.darkGrey} />
                            <TextInput
                                placeholder={search}
                                placeholderTextColor={palette.grey}
                                style={{ backgroundColor: palette.white, width: "80%", color: palette.black }}
                                onChangeText={(value) => setSearchInput(value)}
                            />
                        </View>

                        <ScrollView style={{ maxHeight: 250, width: 320 }}>
                            {filteredPlaces.map((item: any, index: React.Key | null | undefined) => {
                                const isSelected = selectedPlaces.some((place: any) => place.nom === item.nom);
                                return (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.languageItem,
                                            { borderColor: isSelected ? 'blue' : 'black' },
                                        ]}
                                        onPress={() => handleSelectPlace(item)} // Pass the complete object to handleSelectPlace
                                    >
                                        <Image
                                            // source={require("../../../assets/images/dubai.jpg")}
                                            source={{ uri: item.imagelieu }}
                                            style={[styles.icon, { borderRadius: 15, width: 50, height: 50 }]}
                                        />
                                        <View style={{ marginLeft: 20 }}>
                                            <Text
                                                style={{
                                                    fontSize: 18,
                                                    width: 240,
                                                    color: isSelected ? 'blue' : 'black',
                                                    fontWeight: isSelected ? 'bold' : 'normal',
                                                }}
                                            >
                                                {item.nom}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>

                        <View style={styles.btns}>
                            <TouchableOpacity
                                style={styles.btn1}    onPress={handleCancel}>
                                <Text style={{ color: palette.black }}>{translate('annuler')}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.btn2} onPress={onApply} >
                                <Text style={{ color: '#fff' }}>{translate('creer')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <TouchableOpacity
                onPress={toggleLangModal}
                style={{
                    position: 'absolute',
                    backgroundColor: palette.colorProjet1,
                    padding: 15,
                    right: 60, bottom: 5,
                    marginHorizontal: 16,
                    borderRadius: 20,
                    flexDirection: "row",
                    justifyContent: "center",
                }}
            >
                {showLangModal ? (
                    <AntDesign name="menu-fold" size={25} color={palette.white} />
                ) : (
                    <SimpleLineIcons name="menu" size={25} color={palette.white} />
                )}
                <Text
                    style={{
                        color: palette.white,
                        fontSize: 20,
                        fontWeight: "bold",
                        marginRight: 28,
                        marginLeft: 28,
                    }}
                >
                    {translate('lieux_a_visiter')}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default PlaceList;