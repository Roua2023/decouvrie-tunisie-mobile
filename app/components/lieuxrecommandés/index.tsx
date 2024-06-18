

import React, { useEffect, useState } from 'react';
import {Image, View, StyleSheet, TouchableOpacity, Text, FlatList, TextInput, ImageBackground, Animated} from 'react-native';
import { shadow, sizes, spacing2} from '../../theme/spacing';
import {palette} from '../../theme/palette';
import Header from '../header';
import { ScrollView } from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useDispatch, useSelector } from '../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { recupererLieuxParPreference } from '../../redux/slices/lieuxrecom.slice';
import { recupererListeLieux } from '../../redux/slices/lieu.slice';

const CARD_WIDTH = sizes.width / 2 - (spacing2.l + spacing2.l / 2);
const CARD_HEIGHT = 220;



const LieuxRecommendes = () => {
  const dispatch = useDispatch();

  const lieux = useSelector((state: any) => state.lieuxRec.lieuxRecommandes); 
  const touslieux = useSelector((state: any) => state.lieuProximity.touslieux); 

  console.log("tous  les lieux",touslieux);
  
  const [opacity] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    dispatch(recupererListeLieux());
    AsyncStorage.getItem('visiteur').then((visiteur) => {
          if (visiteur) {
    
            const parsedVisiteur = JSON.parse(visiteur);
            const visitorId = parsedVisiteur.id;
            dispatch(recupererLieuxParPreference(visitorId)).then((action: any) => {
             
              console.log("lieuxxxx recommmmmmm ",lieux);
    
            });
          }
        });
  
    
    
  }, []);

  return (


    <View style={{ flex: 1 }}>

      <Header />

      <View>
        <View style={styles.containerheader}>
          <Text style={styles.mainTitle}>Découvrez</Text>
          <Text style={styles.secondTitle}>vos futurs endroits préférés</Text>
        </View>
        {/* search bar */}
    
        </View>
     


<View style={{  bottom:115,}}>

<FlatList 
    data={touslieux}
    numColumns={2}
    columnWrapperStyle={{gap:10, paddingHorizontal:12}}
    contentContainerStyle={{gap:10, paddingBottom:20}}
    keyExtractor={(item,idx)=>item.nom }
    showsVerticalScrollIndicator={false}
    renderItem={({item})=>{
      return (
        <TouchableOpacity
        // key={index}
        style={{
          width: '49%',
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 8,
          marginBottom: 6,
          backgroundColor: '#fff',
        }}
      >
        <Image
       source={{ uri: item.imagelieu }} // Placeholder image source
          style={{ width: '100%', height: 160, borderRadius: 8, marginBottom: 8 }}

          
        />

        <Text style={{  fontSize: 18, fontWeight: 'bold' }}>{item.nom}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <FontAwesome name="map-marker" size={20} color={palette.colorProjet1} />
          <Text style={{ color: '#428288', fontSize: 14, fontWeight: 'bold', marginLeft: 4 }}>{item.adresse}</Text>
        </View>
      </TouchableOpacity>
      );
    }}
    ListHeaderComponentStyle={{marginVertical:10}}
    ListHeaderComponent={()=> (
      <View 
      // style={{bottom:75}}
      >
         <Text style={{ fontWeight:"600", left:"5%",bottom:"2%",color:"black"}}>Lieux recommandées</Text>
      <FlatList
        horizontal={true}
        style={{paddingVertical:5}}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap:10, paddingHorizontal:12}}
        data={lieux}
        keyExtractor={(item,idx) => item.id}
        renderItem={({item})=>(
          <TouchableOpacity
        //onPress={navigation.navigate('lieuxrecomm')}
    style={{
        width: 300,
        height: 150,
        borderRadius: 10,
        overflow: 'hidden',
        left: "4%",
       

    }}>
    <ImageBackground
          source={{ uri: item.imagelieu }}
        style={{
            width: '100%',
            height: '100%',
            justifyContent: 'flex-end',
        }}
        resizeMode="cover"
    >
              <View style={{ backgroundColor: 'rgba(0,0,0,0.4)', padding: 5, borderRadius: 12 , position: 'absolute', top: 5, left: 5}}>


              
        <Text style={{ color: palette.white, fontSize: 20, fontWeight: 'bold', }}>Détails</Text>
      
        
</View>

{/* 
 <Animated.View style={[styles.hoverTextContainer, { opacity }]}>
        <Text style={styles.hoverText}>Découvrir son histoire...</Text>
      </Animated.View> */}
        {/* <View style={{ backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 12 }}>

            <Text style={{ color: 'white', fontSize: 14, marginBottom: 4, flexWrap: 'wrap' }}></Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}></Text>
            </View>
        </View> */}
    </ImageBackground>
</TouchableOpacity>
        )}


        
      />
      <View style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        flexDirection:"row",
        paddingHorizontal:12,
        marginTop:5,
        left:7,
      }}>
        <Text style={{ fontWeight:"600",color:"black"}}>Tous</Text>
        <Text style={{ color:"skyblue"}}>...</Text>
      </View>
    </View>



    )}
    />



</View>




        </View>
    // </View>
  
  );
};

const styles = StyleSheet.create({
  container: {
   bottom:70,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cardContainer: {
    marginLeft: spacing2.l,
    marginBottom: spacing2.l,
  },
  hoverTextContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 5,
    borderRadius: 5,
  },
  hoverText: {
    color: 'white',
    fontSize: 16,
  },

  searchBar: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginHorizontal: 30,
    marginTop: "2%",
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: palette.white,
    borderRadius: sizes.radius,
  },
  imageBox: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT - 60,
    borderTopLeftRadius: sizes.radius,
    borderTopRightRadius: sizes.radius,
    overflow: 'hidden',
  },
  image: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT - 60,
    resizeMode: 'cover',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: 16,
    marginRight: 10,
  },
  titleBox: {
    flex: 1,
  },
  title: {
    marginVertical: 4,
    fontSize: sizes.body,
    fontWeight: 'bold',
    color: palette.primary,
  },
  location: {
    fontSize: sizes.body,
    color: palette.lightGrey,
  },



  containerheader: {
    bottom:"55%",
    paddingHorizontal: spacing2.l,
    paddingVertical: spacing2.l,
  },
  mainTitle: {
    fontSize: sizes.title,
    fontWeight: 'bold',
  },
  secondTitle: {
    fontSize: sizes.title,
  },



  searchebarsection: {
   bottom:105,
    marginVertical:5,
    // backgroundColor:"red",
    justifyContent:"center",
    alignItems:"center"


  },
  searchbar: {
    flexDirection: 'row',
    width:320,
    backgroundColor:palette.white,
    padding:16,
    margin:6,
    height:75,
   
    borderRadius:10,
  },
});

export default LieuxRecommendes;








   {/* center */}
        {/* <View style={{bottom:75}}>
          <FlatList
            horizontal={true}
            style={{paddingVertical:5}}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap:10, paddingHorizontal:12}}
            data={data}
            keyExtractor={(item,idx) => item.nom}
            renderItem={({item})=>(
              <TouchableOpacity
                style={{
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center",
                  flexDirection:"row",
                  width:300,
                  height:170,
                  backgroundColor:"#fca5a5",
                  borderRadius:20,
                }}>
                <Text>{item.nom}</Text>
              </TouchableOpacity>
            )}


            
          />
          <View style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            flexDirection:"row",
            paddingHorizontal:12,
            marginTop:15,
          }}>
            <Text style={{ fontWeight:"600"}}>les plus visité</Text>
            <Text style={{ color:"skyblue"}}>...</Text>
          </View>
        </View>
   */}



      {/* bottom center */}
     
        {/* <View style={{ paddingHorizontal: 12, marginBottom: 75 }}> */}
          {/* <Text style={{ fontWeight: "600", color: "#000", fontSize: 15, marginTop: 10, marginBottom: 5 }}>Lieux recommandés</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10 }}>
            {data.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  width: '48%',
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#ccc',
                  padding: 8,
                  marginBottom: 8,
                  backgroundColor: '#fff',
                }}
              >
                <Image
                  source={{ uri: 'https://via.placeholder.com/160' }} // Placeholder image source
                  style={{ width: '100%', height: 160, borderRadius: 8, marginBottom: 8 }}

                  
                />

                <Text style={{ color: '#428288', fontSize: 18, fontWeight: 'bold' }}>Titre de l'élément</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <FontAwesome name="map-marker" size={20} color="#8597A2" />
                  <Text style={{ color: '#428288', fontSize: 14, fontWeight: 'bold', marginLeft: 4 }}>Emplacement</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View> */}




// import React from 'react';
// import { Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';

// const data = [
//   { nom: "lieu1" },
//   { nom: "lieu2" },
//   { nom: "lieu3" },
//   { nom: "lieu4" },
//   { nom: "lieu5" },
//   { nom: "lieu6" },
//   { nom: "lieu4" },
//   { nom: "lieu5" },
//   { nom: "lieu6" },
//   { nom: "lieu4" },
 
// ];

// const LieuxRecommendes = () => {
//   return (
//     <ScrollView>


// <View style={{ paddingHorizontal: 12, marginTop: 10 }}>
//       <Text style={{ fontWeight: "600", color: "#000", fontSize: 15, marginTop: 10, marginBottom: 5 }}>Lieux recommandés</Text>
//       <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10 }}>
//         {data.map((item, index) => (
//           <TouchableOpacity
//             key={index}
//             style={{
//               width: '48%',
//               borderRadius: 8,
//               borderWidth: 1,
//               borderColor: '#ccc',
//               padding: 8,
//               marginBottom: 8,
//               backgroundColor: '#fff',
//             }}
//           >
//             <Image
//               source={{ uri: 'https://via.placeholder.com/160' }} // Placeholder image source
//               style={{ width: '100%', height: 160, borderRadius: 8, marginBottom: 8 }}
//             />
//             <Text style={{ color: '#428288', fontSize: 18, fontWeight: 'bold' }}>Titre de l'élément</Text>
//             <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
//               <FontAwesome name="map-marker" size={20} color="#8597A2" />
//               <Text style={{ color: '#428288', fontSize: 14, fontWeight: 'bold', marginLeft: 4 }}>Emplacement</Text>
//             </View>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//     </ScrollView>
   
//   );
// };

// export default LieuxRecommendes;
