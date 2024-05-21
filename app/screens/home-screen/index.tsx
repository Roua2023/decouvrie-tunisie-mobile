import React, {FC} from 'react';
import {View, Text, TouchableOpacity, ScrollView, ImageBackground} from 'react-native';
import {translate} from '../../i18n';
import {styles} from './home-screen.style';
import { useNavigation } from '@react-navigation/native';
import { palette } from '../../theme/palette';
import LieuxRecommendés from '../../components/lieuxrecommandés';
import CategoriesList from '../../components/categorieslieux';
import Header from '../../components/header';
import MainTabNavigator from '../../navigation/maintab-navigator';
import CustomTabBar from '../../navigation/maintab-navigator';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import GoogleMapView from '../../components/google-map-view-section';
import ExpositionScreen from '../exposition-screen';

const HomeScreen: FC = () => {
  const navigation = useNavigation<any>();

  const handleGoBack = () => {
    navigation.goBack();
  };


  const navigateToScreen = (screenName:any) => {
    navigation.navigate(screenName);
  }
  return (
   

<View style={{ flex: 1 }}>
<Header/>
<ScrollView style={{backgroundColor:palette.darkWhite,flex:1}}>
      
{/* <GoogleMapView /> */}

      {/* Commencer */}
        {/* <LieuxRecommendés></LieuxRecommendés>
        <CategoriesList></CategoriesList> */}
{/*     
<ExpositionScreen /> */}

<View>
<TouchableOpacity
      style={{
       

      }}
     onPress=
     
     //{ handleLogout}
       { navigation.navigate('expos')
    }
    >
      <Text style={{ textAlign:"left", top:"40%", fontWeight:"bold", fontFamily: 'BalooBhaijaan2',
        
        fontSize: 20, color:"black"    }}>vers expos</Text>
    </TouchableOpacity>

</View>

      </ScrollView>
      

</View>

    
  
   
  );
};

export default HomeScreen;


{/* <View style={styles.mainContainer}>
<Text style={styles.textStyle}>{translate('appName')}</Text>
<TouchableOpacity onPress={handleGoBack}>
  <Text style={styles.btn}>Retour</Text>
</TouchableOpacity>
</View> */}