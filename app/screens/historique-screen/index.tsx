import React, { FC, useEffect, useState } from 'react';
import { Text, View, FlatList, StyleSheet, Dimensions, Image, TextInput } from 'react-native';
import Header from '../../components/header';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { palette } from '../../theme/palette';
import { screenWidth } from '../profil-screen/profil-screen.style';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './historique-screen.style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dispatch, useDispatch, useSelector } from '../../redux/store';
import { recupererHistorique } from '../../redux/slices/historique.slice';

const data = [
  {
    id: '1',
    name: 'lieu1',
    location: 'Paris',
    date: '2024-05-01',
    time: '14:23',
    duration: '00:25:31',
    avatar: 'https://via.placeholder.com/50',
    incoming: true,
  },
  {
    id: '2',
    name: 'lieu2',
    location: 'New York',
    date: '2024-05-01',
    time: '12:45',
    duration: '00:13:10',
    avatar: 'https://via.placeholder.com/50',
    incoming: true,
  },
  {
    id: '3',
    name: 'lieu3',
    location: 'Tokyo',
    date: '2024-05-01',
    time: '10:41',
    duration: '00:03:37',
    avatar: 'https://via.placeholder.com/50',
    incoming: true,
  },
  {
    id: '4',
    name: 'lieu4',
    location: 'London',
    date: '2024-05-02',
    time: '09:30',
    duration: '00:18:22',
    avatar: 'https://via.placeholder.com/50',
    incoming: true,
  },
  {
    id: '6',
    name: 'lieu6',
    location: 'Tunisie',
    date: '2024-05-02',
    time: '09:30',
    duration: '00:18:22',
    avatar: 'https://via.placeholder.com/50',
    incoming: true,
  },
];

const Historique: FC = () => {

  const [searchText, setSearchText] = useState('');
const dispatch= useDispatch();
  const historique = useSelector((state: any) => state.historique.historiques);


  const recupererHistoriqueVisites = async () => {
    const visiteur = await AsyncStorage.getItem('visiteur');
    if (visiteur) {
      const parsedVisiteur = JSON.parse(visiteur);
      const visitorId = parsedVisiteur.id;
    dispatch(recupererHistorique(visitorId))
    }
  };



  useEffect(() => {
    
    
    recupererHistoriqueVisites();
  
  }, [dispatch]);

  const renderSectionHeader = (date:any) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{date}</Text>
    </View>
  );

  const renderItem = ({ item }:any) => (
    <View style={styles.item}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.time}>{item.time}</Text>
        <Ionicons name="location-sharp" size={20} color={palette.colorProjet1} />
        <Text style={styles.duration}>{item.duration}</Text>
      </View>
    </View>
  );

  const groupedData = historique.reduce((acc:any, item:any) => {
    if (!acc[item.date]) acc[item.date] = [];
    acc[item.date].push(item);
    return acc;
  }, {});
  // const filteredData = searchText ? historique.filter(item=> item.name.toLowerCase().includes(searchText.toLowerCase())) : data;

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.titleContainer}>
      <MaterialCommunityIcons name="history" color="#666" size={30} />
        <Text style={styles.title}>Historique de mes visites</Text>
      </View>

      {/* <TextInput
        style={styles.searchBar}
        placeholder="Rechercher par nom..."
        onChangeText={text => setSearchText(text)}
        value={searchText}
      /> */}
      <>

      <FlatList
        data={Object.keys(groupedData)}
        
        renderItem={({ item }) => (
          <>
            {renderSectionHeader(item)}
            <FlatList
                data={historique} 

              renderItem={renderItem}
              keyExtractor={subItem => subItem.id}
            />
          </>
        )}
        keyExtractor={item => item}
        contentContainerStyle={styles.list}
      />
      </>
     
    </View>
  );
};

export default Historique;



