import React, { FC, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, FlatList, Switch, Image, Animated } from 'react-native';
import { styles } from './exposition-screen.style';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from '../../redux/store';
import { getExposByidsBeacons } from '../../redux/slices/expos.slice';
import Header from '../../components/header';
import { convertireTextVersAudioEtStoker } from '../../redux/slices/audio.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Foundation from 'react-native-vector-icons/Foundation';
import { palette } from '../../theme/palette';

const ExpositionScreen: FC = () => {
  const navigation = useNavigation<any>();
  const [bluetoothEnabled, setBluetoothEnabled] = useState<boolean>(true);
  const [codeModeEnabled, setCodeModeEnabled] = useState<boolean>(false);
  const dispatch = useDispatch();
  const expositions = useSelector((state: any) => state.expo.expos);
  const beacons = useSelector((state: any) => state.beacon.liveBeacons);

  const toggleBluetoothSwitch = () => setBluetoothEnabled((previousState) => !previousState);
  const toggleCodeModeSwitch = () => setCodeModeEnabled((previousState) => !previousState);

  useEffect(() => {
    const ids = ["49a0a"];
    dispatch(getExposByidsBeacons(ids));
  }, [beacons, dispatch]);

  const genererAudioEtNaviguerVersDetails = async (expo: any) => {
    const visiteur = await AsyncStorage.getItem('visiteur');
    if (visiteur) {
      const parsedVisiteur = JSON.parse(visiteur);
      const visitorId = parsedVisiteur.id;
      const response = await dispatch(convertireTextVersAudioEtStoker({ visitorId, lang: 'fr', text: expo.description }));
      if (response.payload) {
        const storedAudioURL = response.payload;
        navigation.navigate('detailsexpo', { expo: expo, urlAudio: storedAudioURL });
      }
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <View style={styles.mainContainer}>
        <View>
          
          <Text style={styles.mainTitle}>Découvrir les expositions à proximité de vous
       
          </Text>
          {/* <Foundation 
          name="mobile-signal" size={40} color={palette.colorProjet1}  
          style={{marginLeft:"10%"}}
          /> */}
          <Text style={styles.secondTitle}>Via</Text>
          <View style={styles.container}>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Bluetooth</Text>
              <Switch
                trackColor={{ false: "#ddd", true: "#00949F" }}
                thumbColor={bluetoothEnabled ? "#FFA500" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleBluetoothSwitch}
                value={bluetoothEnabled}
                style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
              />
            </View>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Un code</Text>
              <Switch
                trackColor={{ false: "#ddd", true: "#00949F" }}
                thumbColor={codeModeEnabled ? "#FFA500" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleCodeModeSwitch}
                value={codeModeEnabled}
                style={{ transform: [{ scaleX: 1.6 }, { scaleY: 1.6 }] }}
              />
            </View>
          </View>
        </View>
        <View style={{ flex: 1, marginTop: "0%" }}>
          <FlatList
            data={expositions}
            numColumns={1}
            contentContainerStyle={{ gap: 10, paddingBottom: 20, margin: "4%" }}
            keyExtractor={(item, idx) => item.nom}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.expoCard}
                onPress={() => genererAudioEtNaviguerVersDetails(item)}
              >
                <Image
                  source={require("../../../assets/images/dame.jpg")}
                  style={styles.expoImage}
                />
              </TouchableOpacity>
              
            )}
            ListHeaderComponentStyle={{ marginVertical: 10 }}
            ListHeaderComponent={() => <View />}
          />
        </View>
      </View>
    </View>
  );
}

export default ExpositionScreen;
