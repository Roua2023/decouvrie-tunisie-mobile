import React, { FC } from 'react';
import { ImageBackground, Text, View, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { palette } from '../../theme/palette';

const OnboardingScreen: FC = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="rgba(0,0,0,0)" />
      <ImageBackground
        style={styles.backgroundImage}
        source={require('../../../assets/images/login1.png')}
      >
        <View style={styles.overlay} />
        <View style={styles.details}>
          <Text style={styles.title}>Découvrez la richesse culturelle de la Tunisie avec Décoverie Tunisie</Text>
          <Text style={styles.subtitle}></Text>
          <Text style={styles.description}>
            Entrez dans un musée, sortez votre médiateur pour lire et écouter l'histoire des œuvres.
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('inscription')}
          >
            <View style={styles.button}>
              <Text style={styles.buttonText}>C'est Parti !</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Superposition noire semi-transparente
  },
  details: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: palette.white, // Texte blanc
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: palette.white, // Texte blanc
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: palette.white, // Texte blanc
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: palette.colorProject,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: palette.white, // Texte blanc
  },
});

export default OnboardingScreen;
