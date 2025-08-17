import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

// Componentes básicos do React Native:
// - View: container para outros componentes (como div no HTML)
// - Text: exibe textos
// - Image: exibe imagens
// - ScrollView: permite rolagem do conteúdo
// - StyleSheet: para estilização

import Header from '../components/Header'; // Importa nosso componente de cabeçalho personalizado

const HomeScreen = () => {
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container}>
      {/* ScrollView permite rolar quando o conteúdo é maior que a tela */}
      <Header logo={require('../assets/images/logo2.png')} />
      {/* Componente Header com a logo */}
      
      <Image
        source={require('../assets/images/makarioslogo1.png')}
        style={styles.banner}
        resizeMode="contain"
      />
      {/* Imagem de banner com ajuste para cobrir o espaço */}

      <View style={styles.content}>
        {/* Container para o conteúdo textual */}
        <Text style={styles.title}>Bem-vindo à Makários</Text>
        {/* Texto com estilo de título */}
        <Text style={styles.text}>
          "Tu és o Deus que fazes milagres; Tu fizeste notória a tua força entre os povos" {"\n"} Salmo 77:14
        </Text>
        {/* Texto descritivo */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1, // Ocupa todo o espaço disponível
    backgroundColor: '#f8ccd4',
    fontFamily: 'arial',
  },
    content: {
    padding: 20,
  },
  banner: {
    alignSelf: 'center', // Centraliza a imagem dentro da View
    width: '100%', // Ajusta a largura para se adequar melhor à tela
    height: 200, 
    borderRadius: 8,
    marginBottom: 20,
    top: 20,
  },
  title: {
    top: 30,
    color: '#a5032e', // Define a cor do texto
    fontSize: 26, // Tamanho da fonte ajustável
    fontWeight: 'bold', // Para destacar o texto
    textAlign: 'center', // Centraliza o texto
  },
  text: {
    top: 60,
    color: '#c11f4b',
    fontSize: 22, // Tamanho da fonte ajustável
    fontWeight: 'bold', // Para destacar o texto
    textAlign: 'center', // Centraliza o texto
  },
});

export default HomeScreen;