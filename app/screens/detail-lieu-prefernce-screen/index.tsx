import React, { useEffect, useState } from 'react';
import { 
    SafeAreaView,
    StatusBar,
    StyleSheet,
    View,
    Text,
    ImageBackground,
    ScrollView,
    FlatList,
    Image,
    TouchableOpacity,
    TextInput,
    Modal
 } from 'react-native';
import { translate, translateText  } from '../../i18n';
import { styles, screenWidth } from './detail-lieu-prefernce-screen.style'; // Importez les styles et les dimensions de l'écran
import { useNavigation, useRoute } from '@react-navigation/native';
import { palette } from '../../theme/palette';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from '../../redux/store';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { color } from '../../theme';
import { handleHoraireByLieuId } from '../../redux/slices/horaireByLieuId.slice';
import axios from 'axios';
import { handleLieuById } from '../../redux/slices/lieu.slice';
import { handleCategireLieuById } from '../../redux/slices/categorie.slice';
import { handleScoreLieu } from '../../redux/slices/historique.slice';

const DetailLieuPreferenceScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const {itemId}:any = route.params;
  console.log('route',itemId);
  const dispatch = useDispatch();
  const [categorie,setCategorie]:any=useState({});
  const [score, setScore] = useState();
  console.log("--------------------------------",score);
  
  const place = useSelector((state: any) => state.lieuProximity.lieuId);
  console.log('place',place);

  const categorieLieu = useSelector((state: any) =>state.categorie.categorieLieu);
  const horaire = useSelector((state: any) => state.horaireByLieuId.horaires);
  console.log('categorieLieu',categorieLieu);

  // Déterminer le jour actuel
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  const jourActuel = jours[new Date().getDay()];

  // Trouver l'horaire correspondant au jour actuel
  const horaireActuel = horaire && horaire.find((horaireJour:any) => horaireJour.idJour === jourActuel);
  console.log('jour',horaireActuel)
  useEffect(() => {
    const fetchData = async () => {
      await dispatch(handleLieuById(itemId));

      const response = await dispatch(handleScoreLieu(itemId));
      if(response.payload.score){
  
        setScore(response.payload.score);
        console.log("score-----------",response.payload.score);
      }
    }
    
    fetchData();
  }, [dispatch, itemId]);

  useEffect(() => {
    if (place && place.categorieId) {
      dispatch(handleCategireLieuById(place.categorieId));
      dispatch(handleHoraireByLieuId(place.id));
      
    }
  }, [dispatch, place]);
  

   const [expanded, setExpanded] = useState(false);

   const toggleExpansion = () => {
    setExpanded(!expanded);
  };

  const [modalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  const renderDescription = () => {
   if (expanded) {
     return (
       <Text style={{ color: '#222222', lineHeight: 24 ,marginTop:1}}>
         {place && place.description}
       </Text>
     );
   } else {
     return (
       <Text style={{ color: '#222222', lineHeight: 28,marginTop:1 }}>
         {translatedDescription.split(' ').slice(0, 14).join(' ') || place && place.description.split(' ').slice(0, 15).join(' ')}
         {translatedDescription.split(' ').length > 20 && '...' || place && place.description.split(' ').length > 15 && '...'}
         {/* {translatedDescription.split(' ').slice(0, 14).join(' ')}
         {translatedDescription.split(' ').length > 20 && '...'} */}
       </Text>
     );
   }
  };


  function goToIternaire() {
    try {
      navigation.navigate("itineraire",{lat:place.latitude,lng:place.longitude});
    } catch (error) {
      console.log(error);
    }
    }

    const [translatedName, setTranslatedName] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
    const [translatedDescription, setTranslatedDescription] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
    const [translatedCategorie, setTranslatedCategorie] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
    const [translatedDay, setTranslatedDay] = useState(''); // Utilisez useState pour stocker la traduction du nom du lieu
    const [translatedInfo, setTranslatedInfo] = useState('');

    // Utilisez useEffect pour traduire le nom du lieu lorsque le composant est monté
   // Utilisez useEffect pour traduire les données du lieu lorsque le lieu est récupéré
useEffect(() => {
  if (place) {
    const fetchTranslatedName = async () => {
      const translationName = await translateText(place.nom);
      setTranslatedName(translationName);
    };

    const fetchTranslatedDescription = async () => {
      const translationDescription = await translateText(place.description);
      setTranslatedDescription(translationDescription);
    };

    const fetchTranslatedCategorie = async () => {
      const translationCategorie = await translateText(categorieLieu.nom);
      setTranslatedCategorie(translationCategorie);
    };

    const fetchTranslatedDay = async () => {
      const translationDay = await translateText(horaireActuel.idJour);
      setTranslatedDay(translationDay);
    };

    fetchTranslatedName();
    fetchTranslatedDescription();
    fetchTranslatedCategorie();
    fetchTranslatedDay();
  }
}, [place, categorieLieu, horaireActuel]);


 
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: palette.white}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{
          flex:1,
          padding: 16,
          backgroundColor:'#FFF'
        }}>
  {/* <Text style={{color:palette.black}}>{translatedData!.nom}</Text> */}
        {/* <Text style={{color:palette.black}}>{translatedData!.description}</Text> */}
  {/* <View>
          {translatedData &&
            Object.entries(translatedData).map(([key, value]) => (
              <Text style={{ color: palette.black }} key={key}>
                {key}: {value}
              </Text>
            ))}
        </View> */}
          <View style={styles.backgroundImageContainer}>
          <ImageBackground style={styles.backgroundImage} source={{uri:place && place.imagelieu}}>
            <View style={styles.header}>
              <View style={styles.headerBtn}>
                <MaterialIcon
                  name="arrow-back-ios-new"
                  style={{color:palette.colorProject}}
                  size={20}
                  onPress={navigation.goBack}
                />
              </View>
              <View style={styles.headerBtnRaiting}>
                <View style={[{marginLeft:15}, styles.facility]}>
                    <AntDesign name='star' size={20} color={palette.colorProjet1} />
                    <Text style={{color: palette.colorProject,paddingLeft:8,fontWeight:'600'}}>{score} {translate('scores')}</Text>
                </View>
              </View>
            </View>
          </ImageBackground>


              <View style={{
                  position:'absolute',
                  bottom: 0,
                  left: 9,
                  flexDirection:'row',
                  backgroundColor:'rgba(0,0,0,0.6)',
                  padding: 8,
                  borderRadius: 32,
              }}>
                  <Image style={styles.image} source={{uri:categorieLieu && categorieLieu.image}}/>

                  <View style={{marginLeft: 8,marginTop:1,paddingRight:10}}>
                      <Text style={{
                          fontSize: 16,
                          fontWeight: '600',
                          color:'#FFF'
                      }}>
                        {translatedCategorie || categorieLieu && categorieLieu.nom}
                        {/* {translatedCategorie} */}
                      </Text>
                  </View>
              </View>
          </View>

          <Text style={{
              fontSize: 30,
              fontWeight: '600',
              color:'#242424',
              marginTop: 26
          }}>
           {translatedName || place && place.nom}
           {/* {translatedName} */}
         
          </Text>

          <View>
          {renderDescription()}

      {place && place.description.split(' ').length > 15 && (
        <TouchableOpacity 
        // onPress={toggleExpansion}
        onPress={toggleModal}
        >
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 8
          }}>
            <Text style={{
              color: '#EB5757',
              fontSize: 16,
              fontWeight: '600',
              marginRight: 8
            }}>
              {expanded ? `${translate('lireMoins')}` : `${translate('lirePlus')}`}
            </Text>
            <FontAwesome5 name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color='#EB5757' />
          </View>
        </TouchableOpacity>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={toggleModal}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
          <Image
            source={require('../../../assets/no-emoji.gif')}
            style={{height: 150, width: 250, marginVertical: 10}}
          />

          
            <Text style={{color:palette.black, fontSize: 17,marginBottom:25}}>{translate('msg')}</Text>
            <TouchableOpacity onPress={toggleModal}>
              <Text style={styles.closeButton}>{translate('fermer')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
          <View style={{
              flexDirection:'row',
              justifyContent:'space-between',
              marginTop: 10
          }}>

              <View style={{
                  paddingHorizontal: 12,
                  paddingVertical: 24,
                  justifyContent:'center',
                  alignItems:'center',
                  backgroundColor:'#F8F8F8',
                  borderRadius: 16
              }}>
                  <FontAwesome5 name='credit-card' size={16} color='#8DBCE8' />
                  <Text style={{
                      color:'#222222',
                      marginTop: 4
                  }}>{place && place.tarif} TND</Text>
              </View>

              <View style={{
                  paddingHorizontal: 12,
                  paddingVertical: 24,
                  justifyContent:'center',
                  alignItems:'center',
                  backgroundColor:'#F8F8F8',
                  borderRadius: 16
              }}> 
              <View style={styles.facility}>
                  <FontAwesome5 name='calendar-alt' size={18} color='#81D4A3' />
                    <Text style={styles.facilityText}>
                      {translatedDay || horaireActuel && horaireActuel.jour}
                      {/* {translatedDay} */}
                      </Text>
                  </View>
                  {/* <Text style={{
                      color:'#222222',
                      marginTop: 4
                  }}>
                    {horaireActuel.heureOuverture} {translate('pm')} - {horaireActuel.heureFermuture} {translate('am')}
                  </Text> */}
      
                      <View>
                           {horaireActuel && horaireActuel.heureOuverture && horaireActuel.heureFermuture ? ( 
                          <View>
                            <Text style={{
                                  color:'#222222',
                                  marginTop: 4
                              }}>
                                {horaireActuel.heureOuverture} {translate('pm')} - {horaireActuel.heureFermuture} {translate('am')}
                            </Text>
                          </View>
                         ) : (
                          <Text style={{fontSize: 16, color: '#EB5757'}}> {translate('fermer')}</Text>
                        )} 
                      </View>
                  
              </View>

              <View style={{
                  paddingHorizontal: 12,
                  paddingVertical: 24,
                  justifyContent:'center',
                  alignItems:'center',
                  backgroundColor:'#F8F8F8',
                  borderRadius: 16
              }}>
            <Icon name="aspect-ratio"  style={{color:palette.colorProject}} size={18} />                 
             <Text style={{
                      color:'#222222',
                      marginTop: 4
                  }}>100m {translate('zone')}</Text>
              </View>

          </View>

          <TouchableOpacity style={{
              backgroundColor:palette.colorProjet1,
              justifyContent:'center',
              alignItems:'center',
              borderRadius: 16,
              padding: 16,
              marginTop: 10
          }}
          onPress={goToIternaire}
          >
              <Text style={{
                  color:'#FFF',
                  fontSize: 24,
                  // fontWeight: 600
              }}>{translate('destination')}</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailLieuPreferenceScreen;
