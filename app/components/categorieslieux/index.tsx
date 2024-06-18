import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { useDispatch, useSelector } from '../../redux/store';
import { recupererListeCategories } from '../../redux/slices/categorie.slice';
import { translate, translateText } from '../../i18n';
import { styles } from './categorieslieux.style';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { palette } from '../../theme/palette';

// Interface pour la catégorie
interface Category {
  id: string;
  image: string;
  nom: string;
}

interface RootState {
  categorie: {
    categories: Category[] | null;
  };
}

const CategoriesList = ({ onCategorySelect }: { onCategorySelect: (id: string | null) => void }) => {
  const scrollRef = useRef<ScrollView>(null);
  const itemRef = useRef<TouchableOpacity[] | null[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const dispatch = useDispatch();
  const categories = useSelector((state: RootState) => state.categorie.categories);
console.log('categorie lieu',categories)
  useEffect(() => {
    dispatch(recupererListeCategories());
  }, [dispatch]);

  // État local pour stocker les catégories traduites
  const [translatedCategories, setTranslatedCategories] = useState<Category[]>([]);

  useEffect(() => {
    const translateCategories = async () => {
      if (categories) {
        const translatedCategories: Category[] = [];
        for (const category of categories) {
          let translatedName = category.nom; // Nom de la catégorie par défaut
  
          try {
            translatedName = await translateText(category.nom);
          } catch (error) {
            console.error('Error translating category:', error);
          }
  
          translatedCategories.push({ ...category, nom: translatedName });
        }
        setTranslatedCategories(translatedCategories);
      }
    };
    translateCategories();
  }, [categories]);
  

  const handleSelectCategory = (index: number, id: string | null) => {
    setActiveIndex(index);
    onCategorySelect(id);
  };

 

  return (
    <View style={styles.view}>
      <Text style={styles.title}>{translate('categoriesLieu')}</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 20,
          paddingVertical: 10,
          marginBottom: 10,
        }}
      >
        <TouchableOpacity
          key={-1}
          ref={(el) => itemRef.current[0] = el}
          onPress={() => handleSelectCategory(0, null)}          
          style={
            activeIndex === 0
              ? styles.categoryBtnActive
              : styles.categoryBtn
          }
        >
          <MaterialIcons  name="select-all" size={20} style={{color: palette.black}}/>
          <Text
            style={
              activeIndex === 0
                ? styles.categoryBtnTxtActive
                : styles.categoryBtnTxt
            }
          >
            {translate('tous')}
          </Text>
        </TouchableOpacity>
        {translatedCategories.map((item, index) => (
          <TouchableOpacity
            key={index}
            ref={(el) => itemRef.current[index + 1] = el}
            onPress={() => handleSelectCategory(index + 1, item.id)}
            style={
              activeIndex === index + 1
                ? styles.categoryBtnActive
                : styles.categoryBtn
            }
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 20, height: 20 }}
            />
            <Text
              style={
                activeIndex === index + 1
                  ? styles.categoryBtnTxtActive
                  : styles.categoryBtnTxt
              }
            >
            {item.nom}    
  </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoriesList;
