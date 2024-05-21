import React, { FC } from 'react'
import { Dimensions, FlatList, Text, TouchableOpacity, View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../theme/palette';
import PlaceIteam from '../place-iteam'

const PlaceList: FC = () => {
  // Vous pouvez définir un tableau vide ou fournir les données à afficher dans votre liste
  const placeListData: ArrayLike<any> | null | undefined = [
    { id: 1, name: 'Place 1', latitude: 37.1, longitude: 10.1 },
    { id: 2, name: 'Place 2', latitude: 37.2, longitude: 10.2 },
    // Ajoutez un nouvel élément
    { id: 3, name: 'Place 3', latitude: 37.3, longitude: 10.3 },
    { id: 1, name: 'Place 1', latitude: 37.1, longitude: 10.1 },
    { id: 2, name: 'Place 2', latitude: 37.2, longitude: 10.2 },
    // Ajoutez un nouvel élément
    { id: 3, name: 'Place 3', latitude: 37.3, longitude: 10.3 },
  ];
    return (
      <View>
        <LinearGradient
          // Background Linear Gradient
          colors={["transparent", palette.white]}
          style={{ padding: 20, width: Dimensions.get("screen").width }}
        >
          <FlatList
            data={placeListData}
            horizontal={true}
            renderItem={({ item, index }) => {
              if (index <= 10) {
                return (
                  <TouchableOpacity 
                    // onPress={()=>navigation.navigate(
                    //     'place-detail',
                    //     {
                    //         place:item
                    //     }
                    // )}
                  >
                    <PlaceIteam />
                  </TouchableOpacity>
                );
              } else {
                return null; // Retourner null si l'index est supérieur à 6
              }
            }}
          />
        </LinearGradient>
      </View>
    )
}

export default PlaceList;
