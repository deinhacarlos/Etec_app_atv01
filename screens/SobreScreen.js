import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const SobreScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo2.png')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre AD Makários</Text>
        
        <Image 
          source={require('../assets/images/makarioslogo2.png')} 
          style={styles.image}
          resizeMode="contain"
        />
        
        <Text style={styles.text}>
          A Assembleia de Deus Makários é uma associação religiosa sem fins lucrativos, 
          fundada em 2007, com sede em Guarulhos/SP. Seu propósito é prestar culto a Deus, 
          pregar o Evangelho e promover a fraternidade cristã entre seus membros. A administração 
          é conduzida por um Conselho Deliberativo e uma Diretoria Executiva.
        </Text>
        
        <Text style={styles.subtitle}>Nossos Valores</Text>
        
        <View style={styles.valuesContainer}>
          <Text style={styles.valueTitle}>• Fé e Adoração</Text>
          <Text style={styles.valueText}>Cultuar a Deus em espírito e verdade.</Text>

          <Text style={styles.valueTitle}>• Evangelização</Text>
          <Text style={styles.valueText}>Propagar a doutrina cristã e batizar os convertidos.</Text>

          <Text style={styles.valueTitle}>• Fraternidade Cristã</Text>
          <Text style={styles.valueText}>Fortalecer a comunhão e o crescimento espiritual dos membros.</Text>

          <Text style={styles.valueTitle}>• Serviço e Compromisso</Text>
          <Text style={styles.valueText}>Participação ativa na vida da igreja e obediência aos princípios bíblicos.</Text>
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
  content: {
    padding: 20,
  },
  image: {
    alignSelf: 'center',
    width: '100%',
    height: 200, 
    marginBottom: 20,
  },
  title: {
    color: '#a5032e',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subtitle: {
    color: '#a5032e',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#0D0D0D',
    marginBottom: 15,
    textAlign: 'justify',
  },
  valuesContainer: {
    marginBottom: 20,
  },
  valueTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a5032e',
    marginTop: 10,
  },
  valueText: {
    fontSize: 16,
    color: '#0D0D0D',
    marginBottom: 5,
    textAlign: 'justify',
  },
});

export default SobreScreen;