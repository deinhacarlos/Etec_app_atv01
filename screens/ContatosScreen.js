import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Ícones
import Header from '../components/Header';

const ContatosScreen = () => {
  const handleFacebookPress = () => {
    Linking.openURL('https://www.facebook.com/p/AD-Mak%C3%A1rios-100063611470732/'); // Link do Facebook
  };

  const handleInstagramPress = () => {
    Linking.openURL('https://www.instagram.com/explore/locations/709295747/assembleia-de-deus-makarios/'); // Link do Instagram
  };

  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo2.png')} />
      <Image source={require('../assets/images/cultos.png')} style={styles.banner} resizeMode="cover" />
      
      <View style={styles.content}>
        <Text style={styles.title}>Nossos Contatos</Text>

        {/* Endereço da Sede */}
        <View style={styles.contactContainer}>
          <Text style={styles.contactTitle}>📍 Endereço Sede</Text>
          <Text style={styles.contactInfo}>Rua Mauro Rodrigues da Silva, 52 - Gopouva - Guarulhos/SP</Text>
          <Text style={styles.contactLabel}>📞 Telefone:</Text>
          <Text style={styles.contactInfo}>(11) 96112-2012</Text>
        </View>

        {/* Endereço da Filial */}
        <View style={styles.contactContainer}>
          <Text style={styles.contactTitle}>📍 Endereço Filial</Text>
          <Text style={styles.contactInfo}>Rua Trajano de Faria, 72 - Taboão - Guarulhos/SP</Text>
          <Text style={styles.contactLabel}>📞 Telefone:</Text>
          <Text style={styles.contactInfo}>(11) 98070-1224</Text>
        </View>

        {/* Redes Sociais */}
        <View style={styles.socialMedia}>
          <TouchableOpacity style={styles.socialIcon} onPress={handleFacebookPress}>
            <Ionicons name="logo-facebook" size={32} color="#8C2742" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialIcon} onPress={handleInstagramPress}>
            <Ionicons name="logo-instagram" size={32} color="#8C2742" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8ccd4',
  },
  banner: {
    width: '100%',
    aspectRatio: 16 / 9, // Mantém proporção ajustável
    resizeMode: 'contain',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#8C2742',
    textAlign: 'center',
  },
  contactContainer: {
    backgroundColor: '#F2F2F2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8C2742',
    marginBottom: 5,
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8C2742',
  },
  contactInfo: {
    fontSize: 16,
    color: '#0D0D0D',
    marginBottom: 10,
  },
  socialMedia: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  socialIcon: {
    marginHorizontal: 15,
  },
});

export default ContatosScreen;