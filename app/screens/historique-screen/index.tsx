import React, { FC, useEffect, useRef, useState } from 'react';
import { Text, View, SectionList, StyleSheet, Image, TextInput } from 'react-native';
import Header from '../../components/header';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { palette } from '../../theme/palette';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from '../../redux/store';
import { recupererHistorique } from '../../redux/slices/historique.slice';
import { styles } from './historique-screen.style';
import { handleLieuById } from '../../redux/slices/lieu.slice';

const Historique: FC = () => {
  const [searchText, setSearchText] = useState('');
  const dispatch = useDispatch();
  const historique = useSelector((state: any) => state.historique.historiques) || [];
  const lieuxDetails = useRef<{ [key: string]: any }>({});

  const recupererHistoriqueVisites = async () => {
    const visiteur = await AsyncStorage.getItem('visiteur');
    if (visiteur) {
      const parsedVisiteur = JSON.parse(visiteur);
      const visitorId = parsedVisiteur.id;
      dispatch(recupererHistorique(visitorId));
    }
  };

  const recupererDetailsLieu = async (lieuId: string) => {
  
      const response = await dispatch(handleLieuById(lieuId));
      console.log("lieuuuuuuuuuuu1",response.payload);

      lieuxDetails.current[lieuId] = response.payload;
      console.log("lieuuuuuuuuuuu15",lieuxDetails);

    
  };

  useEffect(() => {
    recupererHistoriqueVisites();
  }, [dispatch]);

  useEffect(() => {
    historique.forEach((historiqueItem: any) => {
      recupererDetailsLieu(historiqueItem.lieuId);
    });
  }, [historique]);

  const renderSectionHeader = ({ section: { title } }: any) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  const renderItem = ({ item }: any) => {
    const lieu = lieuxDetails.current[item.lieuId];
    
    if (typeof lieu !== 'undefined') {
      return (
        <View style={styles.item}>
          <Image source={{ uri: lieu.imagelieu || 'https://via.placeholder.com/50' }} style={styles.avatar} />
          <View style={styles.textContainer}>
            <Text style={styles.name}>{lieu.nom || 'Nom du lieu'}</Text>
            <Text style={styles.location}>{item.dateVisite || 'Localisation du lieu'}</Text>
          </View>
          <View style={styles.detailsContainer}>
            {/* <Text style={styles.time}>9.30</Text> */}
            <Ionicons name="location-sharp" size={25} color={palette.colorProjet1} 
        
            />
            <Text style={styles.duration}>{lieu.adresse}</Text>
          </View>
        </View>
      );
    } else {
      // Gérer le cas où 'lieu' n'est pas défini
      return (
        <View style={styles.item}>
          {/* Affichez un chargement ou un composant de chargement ici si nécessaire */}
        </View>
      );
    }
  };

  // Nouveau code pour trier les données historiques par date
  const sortedHistorique = [...historique].sort((a, b) => {
    return new Date(b.dateVisite).getTime() - new Date(a.dateVisite).getTime();
  });

  const groupedData = sortedHistorique.reduce((acc: any, item: any) => {
    const date = item.dateVisite;
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  const sections = Object.keys(groupedData).map(date => ({
    title: date,
    data: groupedData[date],
  }));
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.titleContainer}>
        <MaterialCommunityIcons name="history" color="black" size={30} />
        <Text style={styles.title}>Historique de mes visites</Text>
      </View>

      {/* <TextInput
        style={styles.searchBar}
        placeholder="Rechercher par nom..."
        onChangeText={text => setSearchText(text)}
        value={searchText}
      /> */}

      {sections.length > 0 ? (
        <SectionList
          sections={sections}
          renderSectionHeader={renderSectionHeader}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.id + index}
          contentContainerStyle={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucune donnée disponible</Text>
        </View>
      )}
    </View>
  );
};



export default Historique;