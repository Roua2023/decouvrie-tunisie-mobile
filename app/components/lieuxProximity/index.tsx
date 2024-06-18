import React, { Component, useEffect, useRef, useState } from 'react'
import { 
    FlatList,
    Image,
    ListRenderItem,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
 } from 'react-native'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { palette } from '../../theme/palette';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './lieuxProximity.style';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useSelector } from '../../redux/store';
import { useNavigation } from '@react-navigation/native';
import { translate, translateText } from '../../i18n';


const LieuxProximity = ({ selectedCategoryId }: { selectedCategoryId: string | null }) => {
  const navigation = useNavigation<any>();

  const [loading, setLoading] = useState(false);
  // Simuler la récupération des données depuis le backend avec un useEffect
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
    }, [item]);

    return (
      <TouchableOpacity onPress={() => handleItemPress(item)}>
        <View style={styles.item}>
          <Image source={{ uri: item.imagelieu }} style={styles.image} />
          <View >
            <Text numberOfLines={2} style={styles.itemTxt}>
              {translatedName || item.nom}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5}}>
              <MaterialCommunityIcons name="map-marker-distance" size={22} color={palette.colorProject} />
              <Text style={styles.itemReviews}>
                {translate('distance')} : 1450 {translate('unité')}
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', marginLeft:100}}>
              <Ionicons name="star" size={20} color={palette.colorProjet1} />
              <Text style={styles.itemRating}>Excellent</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const filteredPlaces = selectedCategoryId ? places.filter((place: any) => place.categorieId === selectedCategoryId) : places;

  return (
    // <View style={styles.view}>
    //   <Text style={styles.title}>{translate('lieuxPlusProches')}</Text>
    //   <FlatList data={loading ? [] : places} renderItem={({ item }) => <TranslatedItem item={item} />} horizontal showsHorizontalScrollIndicator={false} />
    // </View>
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