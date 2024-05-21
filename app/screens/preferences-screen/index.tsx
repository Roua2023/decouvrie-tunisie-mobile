import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, Animated, Easing, FlatList, Image, ActivityIndicator } from 'react-native';

import { useNavigation, useRoute } from '@react-navigation/native';
import { recupererListeCategories } from '../../redux/slices/categorie.slice';
import { useDispatch, useSelector } from '../../redux/store';
import { styles } from './preference-screen.style';
import { palette } from '../../theme/palette';
import { handleRegistry } from '../../redux/slices/register.slice';
import Toast from 'react-native-toast-message';

const Preference = () => {
  const [selectedCategories, setSelectedCategories] = useState<any[]>([]);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));
  const navigation = useNavigation<any>();
  const categories = useSelector((state) => state.categorie.categories); // Récupérer les catégories depuis le store Redux
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  console.log("categories recupererees", categories);
const route= useRoute();
  const { data }:any = route.params;

  // Accéder aux données de l'utilisateur
  // const { nom, prenom,imageProfile, email, password } = data;
  console.log("here visiteur dataaaaaaaa",data);
  

  useEffect(() => {

      // Appeler le thunk pour récupérer les catégories
      dispatch(recupererListeCategories());
      Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.ease,
          useNativeDriver: true,
      }).start();
      
    
  }, [fadeAnim, dispatch]);

  const animateScale = () => {
      Animated.sequence([
          Animated.timing(scaleAnim, {
              toValue: 1.1,
              duration: 200,
              easing: Easing.ease,
              useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 200,
              easing: Easing.ease,
              useNativeDriver: true,
          }),
      ]).start();
  };

  const handleCategoryPress = (category: any) => {
    animateScale();
    const isSelected = selectedCategories.some((c: any) => c.id === category.id);
    if (isSelected) {
        setSelectedCategories(selectedCategories.filter((c: any) => c.id !== category.id));
    } else {
        setSelectedCategories([...selectedCategories, category]);
    }
    console.log("Catégories à enregistrer", selectedCategories);
};

  const handleSubmit = async () => {
    // console.log("visiteur a enregistrer**************",   data.nom, 
    //      data.prenom,
    //     data.imageProfile,
    //     data.email, 
    //      data.password ,
    //     selectedCategories);

    setIsLoading(true);
    try {
      const response = await dispatch(handleRegistry({
        nom: data.nom, 
        prenom: data.prenom,
        imageProfile: data.imageProfile,
        email: data.email, 
        password: data.password ,
        preferences:selectedCategories
      }));
      console.log(response);
      
      setIsLoading(false);
      if(response && response.payload) {
        Toast.show({
          type: "success",
          text1: "Sign Up Successful",
          text2: "You have successfully registered!",
        });
       // setIsLoading(false);
       navigation.navigate("connexion");

      } else {
        Toast.show({
          type: "error",
          text1: "Erreur d'inscription",
          text2: "Une erreur est survenue lors de l'inscription",
        });
        //setIsLoading(false);
        //navigation.navigate("inscription");
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Erreur de connexion",
        text2: "Une erreur est survenue lors de la connexion",
      })
      //setIsLoading(false);
      //navigation.navigate("inscription");
    }
  };









  return (
      <View style={{ flex: 1 }}>
          <View style={{ justifyContent: 'center', alignItems: 'center', top: "8%" }}>
              <Text style={{
                  fontWeight: "600",
                  fontSize: 24,
                  color: palette.black,
                  paddingVertical: 2,
                  marginLeft: "6%",
                  textAlign: 'center',
              }}>
                  Personnalisez votre expérience en sélectionnant vos préférences
              </Text>
          </View>

          <Animated.View style={[{ opacity: fadeAnim }]}>
              <FlatList
                  style={{ paddingVertical: 5, top: "25%" }}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 12 }}
                  data={categories} // Utiliser les catégories récupérées depuis le store Redux
                  keyExtractor={(item, idx) => item.id}
                  renderItem={({ item }) => (
                      <TouchableOpacity
                          style={[
                              { flexDirection: "row", justifyContent: "center", alignItems: "center" },
                              {
                                  width: 100, height: 100, borderRadius: 20, marginHorizontal: 8, marginVertical: 20,
                                  backgroundColor: palette.lighterGrey,
                                  transform: [{ scale: scaleAnim }],
                              },
                              selectedCategories.includes(item.id) && styles.selectedCategory,
                          ]}
                          onPress={() => handleCategoryPress(item)}
                      >
                          <View
                              style={{
                                  alignItems: 'center',
                                  width: 70, height: 70,
                                  justifyContent: 'center', borderRadius: 15,
                              }}
                          >
                              <Image 
                              source={require("../../../assets/icons/pompeii.png")}
                            //  source={{ uri: item.image }} 
                              style={{ width: 40, height: 30 }} />
                              <Text style={{ fontSize: 15, color: palette.colorProjet1, fontFamily: 'raleway', textAlign: "center" }}>{item.nom}</Text>
                          </View>
                      </TouchableOpacity>
                  )}
                  numColumns={3}
              />
          </Animated.View>

          <View style={{ alignItems: 'center', marginTop: "35%" }}>
  <TouchableOpacity
    style={styles.logoutButton}
    onPress={handleSubmit}
    disabled={isLoading} // Désactiver le bouton lorsqu'il est en cours de chargement
  >
    {isLoading ? (
      <ActivityIndicator size="small" color="#FFF" />
    ) : (
      <Text style={styles.logoutButtonText}>Valider</Text>
    )}
  </TouchableOpacity>
</View>

      </View>
  );
};

export default Preference;
