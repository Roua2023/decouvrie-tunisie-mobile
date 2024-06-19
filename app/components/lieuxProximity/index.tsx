import React, { Component, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { palette } from '../../theme/palette';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './lieuxProximity.style';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useDispatch, useSelector } from '../../redux/store';
import { useNavigation } from '@react-navigation/native';
import { translate, translateText } from '../../i18n';
import { onDisplayNotification } from '../../utils/notificationHelper';
import { handleScoreLieu } from '../../redux/slices/historique.slice';

const LieuxProximity = ({ selectedCategoryId }: { selectedCategoryId: string | null }) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const places = useSelector((state: any) => state.lieuProximity.lieux);
  console.log('proximity lieu : ', places);

  useEffect(() => {
    console.log('Update Listing');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 200);
  }, []);

  const handleItemPress = (item: any) => {
    navigation.navigate('detailLieuPreference', { itemId: item.id });
  };

  const TranslatedItem = ({ item }: { item: any }) => {
    const [translatedName, setTranslatedName] = useState('');
    const [score, setScore] = useState<number | null>(null);

    useEffect(() => {
      const fetchTranslatedName = async () => {
        try {
          const translation = await translateText(item.nom);
          setTranslatedName(translation);
        } catch (error) {
          console.error('Error fetching translated name:', error);
        }
      };

      fetchTranslatedName();

      const sendNotification = async () => {
        try {
          await onDisplayNotification(
            'Décoverie Tunisie',
            `Le site culturel "${item.nom}" est à proximité de vous.`,
            { key: item.nom }
          );
          console.log('Notification envoyée avec succès');
        } catch (error) {
          console.error('Erreur lors de l\'envoi de la notification :', error);
        }
      };

      sendNotification();

      const fetchScore = async () => {
        try {
          const response = await dispatch(handleScoreLieu(item.id));
          if (response.payload) {
            setScore(response.payload);
            console.log("score-----------", response.payload);
          }
        } catch (error) {
          console.error('Erreur lors de la récupération du score :', error);
        }
      };

      fetchScore();
    }, [item, dispatch]);

    return (
      <TouchableOpacity onPress={() => handleItemPress(item)}>
        <View style={styles.item}>
          <Image source={{ uri: item.imagelieu }} style={styles.image} />
          <View>
            <Text numberOfLines={2} style={styles.itemTxt}>
              {translatedName || item.nom}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
              <MaterialCommunityIcons name="map-marker-distance" size={22} color={palette.colorProject} />
              <Text style={styles.itemReviews}>
                {/* {translate('distance')} : 1450 {translate('unité')} */}
                {item.adresse}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', marginLeft: 100 }}>
              <Ionicons name="star" size={20} color={palette.colorProjet1} />
              <Text style={styles.itemRating}>
                {score !== null ? `Score: ` : ' '}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const filteredPlaces = selectedCategoryId ? places.filter((place: any) => place.categorieId === selectedCategoryId) : places;

  return (
    <View style={styles.view}>
      <Text style={styles.title}>{translate('lieuxPlusProches')}</Text>
      <FlatList
        data={loading ? [] : filteredPlaces}
        renderItem={({ item }) => <TranslatedItem item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default LieuxProximity;
