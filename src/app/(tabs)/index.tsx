import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import React from 'react';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const COLORS = {
  background: '#fdfcdc',       
  primaryText: '#0081a7',      
  secondaryText: '#00afb9',    
  iconBackground: '#fed9b7',   
  darkText: '#333333',         
  lightGray: '#EEEEEE',
  footer: '#f07167',
};

const categories = [
  { name: 'Qualidade', icon: 'chef-hat' },
  { name: 'Sabor', icon: 'food-apple' }, 
  { name: 'Aroma', icon: 'food-variant' }, 
  { name: 'Memórias', icon: 'heart-multiple' }, 
  { name: 'Praticidade', icon: 'lightning-bolt' }, 
];


const AppHeader = () => (
  <View style={styles.Header}>
    <Text style={styles.LogoText}>Taste Hub</Text>
  </View>
);

const Bar = () => (
  <View style={styles.BarContainer}>
    {categories.map((item, index) => (
      <TouchableOpacity key={index} style={styles.BarItem}>
        <View style={styles.BarIcone}>
          <MaterialCommunityIcons
            name={item.icon}
            size={24}
            color={COLORS.primaryText} 
          />
        </View>
        <Text style={styles.Label}>{item.name}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default function TabsHomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="dark-content" />
      <AppHeader />
      <Bar />

      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.sectionHeaderContainer}>
          <Text style={styles.sectionTitle}>Tem tudo no Taste Hub!</Text>
          <Text style={styles.sectionSubtitle}>
            Explore alguns de nossos pratos imperdíveis e deliciosos
          </Text>
        </View>
        <View style={styles.cardsContainer}>

          <TouchableOpacity style={[styles.card, { backgroundColor: 'transparent' }]}
            onPress={() => router.navigate('/livros/doces')}>

            <Image
              source={{ uri: 'https://i.pinimg.com/736x/0e/c2/89/0ec289492947872976c5c52215280faa.jpg' }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Tiramisu Tradicional</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, { backgroundColor: 'transparent' }]}
            onPress={() => router.navigate('/livros/salgados')}>

            <Image
              source={{ uri: 'https://i.pinimg.com/1200x/67/d4/b0/67d4b0507f15718fac7e807546148b42.jpg' }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Lasanha</Text>
          </TouchableOpacity>

        </View>

        <View style={styles.cardsContainer}>

          <TouchableOpacity style={[styles.card, { backgroundColor: 'transparent' }]}
            onPress={() => router.navigate('/livros/salgados')}>

            <Image
              source={{ uri: 'https://i.pinimg.com/1200x/95/c6/37/95c637aa3e388ae6aea01260008c5890.jpg' }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Coxinha de Frango</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, { backgroundColor: 'transparent' }]}
            onPress={() => router.navigate('/livros/doces')}>

            <Image
              source={{ uri: 'https://i.pinimg.com/1200x/66/63/f2/6663f282982990e691e15614209258bf.jpg' }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Surpresa de Uva</Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.footer}>Bon appétit!</Text>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    backgroundColor: COLORS.background,
    paddingBottom: 20,
  },

  Header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },

  LogoText: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primaryText,
  },

  BarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 20, 
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },

  BarItem: {
    alignItems: 'center',
    width: '18%', 
  },

  BarIcone: {
    width: 55,
    height: 55,
    borderRadius: 30, 
    backgroundColor: COLORS.iconBackground, 
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },

  Label: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: 'center',
    fontWeight: '600',
  },

  sectionHeaderContainer: {
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaryText,
    marginBottom: 5,
  },

  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    fontWeight: '500',
    paddingHorizontal: 5, 
  },

  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',
  },

  card: {
    width: '48%',
    borderRadius: 12,
    alignItems: 'flex-start',
    marginBottom: 15,
    overflow: 'hidden',
    backgroundColor: COLORS.background, 
  },

  cardImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: COLORS.lightGray,
    resizeMode: 'cover',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.secondaryText,
    textAlign: 'left',
  },

  footer: {
    fontSize: 18,
    color: COLORS.footer,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
  },
});