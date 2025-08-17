import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons'; 
import HomeScreen from '../screens/HomeScreen';
import SobreScreen from '../screens/SobreScreen';
import MusicasScreen from '../screens/MusicasScreen';
import CultosScreen from '../screens/CultosScreen';
import ContatosScreen from '../screens/ContatosScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
   <Tab.Navigator
    screenOptions={({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;
      let IconComponent = Ionicons; // Define Ionicons como padrão

      if (route.name === 'Home') {
        iconName = focused ? 'home' : 'home-outline';
      } else if (route.name === 'Sobre') {
        iconName = focused ? 'information-circle' : 'information-circle-outline';
      } else if (route.name === 'Musicas') {
        iconName = focused ? 'music' : 'music-tone-alt';
        IconComponent = SimpleLineIcons; // Usa SimpleLineIcons para Musicas
      } else if (route.name === 'Cultos') {
        iconName = focused ? 'church' : 'church';
        IconComponent = MaterialIcons; // Usa MaterialIcons para Cultos
      } else if (route.name === 'Contatos') {
        iconName = focused ? 'mail' : 'mail-outline';
      }

      // Retorna o componente de ícone apropriado
      return <IconComponent name={iconName} size={size} color={color} />;
      },
      tabBarStyle: {
      backgroundColor: '#8C2742',
      },
      tabBarActiveTintColor: '#f8ccd4',
      tabBarInactiveTintColor: '#f8ccd4',
      headerShown: false,
      })}
      >


      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Sobre" component={SobreScreen} />
      <Tab.Screen name="Musicas" component={MusicasScreen} />
      <Tab.Screen name="Cultos" component={CultosScreen} />
      <Tab.Screen name="Contatos" component={ContatosScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;