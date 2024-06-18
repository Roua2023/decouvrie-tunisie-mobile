




































import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { palette } from '../theme/palette';
import { Icons } from '../theme/icons/icons';
import HomeScreen from '../screens/home-screen';
import ExpositionScreen from '../screens/exposition-screen';
import Historique from '../screens/historique-screen';
import Profil from '../screens/profil-screen';
import LieuxRecommendes from '../components/lieuxrecommandés';


const TabBottomNavigator = () => {
  const Tab = createBottomTabNavigator();

  return (

    
    <Tab.Navigator
    initialRouteName='Home'
    screenOptions={{
      tabBarActiveTintColor: palette.colorProject,
      headerShown: false,
    }}
 
  >
    <Tab.Screen
      name="Accueil"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="home" color={palette.colorProjet1} size={20} />
        ),
        tabBarLabelStyle: { fontSize: 13 },
      }}
    />
    {/* <Tab.Screen
      name="expos"
      component={ExpositionScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="map-marker-check" color={palette.colorProject} size={20} />
        ),
        tabBarLabelStyle: { fontSize: 13 },
      }}
    /> */}
    <Tab.Screen
      name="Lieux"
      component={LieuxRecommendes}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="map-marker-star" color={palette.colorProjet1} size={20} />
        ),
        tabBarLabelStyle: { fontSize: 13 },
      }}
    />
    <Tab.Screen
      name="Historique"
      component={Historique}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="history" color={palette.colorProjet1} size={20} />
        ),
        tabBarLabelStyle: { fontSize: 13 },
      }}
    />
    <Tab.Screen
      name="Profil"
      component={Profil}
      options={{
        tabBarIcon: ({ color, size }) => (
          <FontAwesome name="user-circle-o" color={palette.colorProjet1} size={20} />
        ),
        tabBarLabelStyle: { fontSize: 13 },
      }}
    />
    </Tab.Navigator>
  );
};
export default TabBottomNavigator;