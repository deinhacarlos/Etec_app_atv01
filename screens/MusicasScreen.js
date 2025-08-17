import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { Audio } from 'expo-av';
import Header from '../components/Header'; // Certifique-se de importar corretamente seu Header

const MusicasScreen = () => {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const streamUrl = 'https://archive.org/download/musicas-gospel/musica-exemplo.mp3';

  const togglePlay = async () => {
    try {
      if (isPlaying && sound) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else {
        if (sound) {
          await sound.playAsync();
          setIsPlaying(true);
        } else {
          const { sound: newSound } = await Audio.Sound.createAsync({ uri: streamUrl });
          setSound(newSound);
          setIsPlaying(true);
          await newSound.playAsync();
        }
      }
    } catch (error) {
      console.error('Erro ao reproduzir o áudio:', error);
    }
  };

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

return (
  <View style={styles.container}>
    <Header logo={require('../assets/images/logo2.png')} />
    <Image source={require('../assets/images/musica.png')} style={styles.fullScreenImage} />
    <View style={styles.overlay}>
      <Text style={styles.title}>Tocar Músicas</Text>
      <TouchableOpacity style={styles.button} onPress={togglePlay}>
        <Text style={styles.buttonText}>{isPlaying ? 'Pausar' : 'Tocar'}</Text>
      </TouchableOpacity>
    </View>
  </View>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullScreenImage: {
    ...StyleSheet.absoluteFillObject, // Ocupa toda a tela
    width: '100%',
    height: '100%',
    marginTop: 80, // Ajuste conforme necessário para não cobrir o Header
  },
  overlay: {
    position: 'absolute',
    top: '50%', // Posiciona no meio da tela verticalmente
    left: '50%', // Posiciona no meio da tela horizontalmente
    transform: [{ translateX: -75 }, { translateY: -40 }], // Centraliza exatamente com base no tamanho do conteúdo
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ffffff',
    textAlign: 'center',
  },
  button: {
    padding: 15,
    backgroundColor: '#8C2742',
    borderRadius: 8,
    width: 150,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default MusicasScreen;