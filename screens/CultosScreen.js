import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const CultosScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo2.png')} />

      <View style={styles.content}>
        <Text style={styles.title}>Nossos Cultos</Text>

        {/* Cultos na Matriz */}
        <Text style={styles.sectionTitle}>Sede:</Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Domingo:</Text> Estudo Bíblico - 10:00h as 13:00h{"\n"}
          <Text style={styles.bold}>Culto da Família:</Text> 18:00h as 21:30h{"\n\n"}
          <Text style={styles.bold}>Segunda-feira:</Text> Campanha conquistando o Impossível - 19:00h as 21:00h{"\n\n"}
          <Text style={styles.bold}>Quarta-feira:</Text> Círculo de Oração - 14:30h as 17:30h{"\n"}
        </Text>

        {/* Cultos na Filial */}
        <Text style={styles.sectionTitle}>Filial:</Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>Domingo:</Text> Estudo Bíblico - 10:00h as 13:00h{"\n"}
          <Text style={styles.bold}>Culto da Família:</Text> 18:00h as 21:30h{"\n\n"}
          <Text style={styles.bold}>Terça-feira:</Text> Círculo de Oração - 14:30h as 17:30h{"\n\n"}
          <Text style={styles.bold}>Quinta-feira:</Text> Culto dos Milagres - 19:00h as 21:00h{"\n"}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8ccd4',
  },
  content: {
    padding: 20,
  },
  title: {
    marginTop: 20,
    color: '#a5032e',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    marginTop: 20,
    color: '#a5032e',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  text: {
    color: '#c11f4b',
    fontSize: 14,
    textAlign: 'justify',
    marginVertical: 5,
  },
  bold: {
    fontWeight: 'bold',
  },
});

export default CultosScreen;