import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import React from 'react';

// Paleta de cores: ["#0081a7", "#00afb9", "#fdfcdc", "#fed9b7", "#f07167"]

const COLORS = {
  background: '#fdfcdc', 
  primaryText: '#0081a7', 
  secondaryText: '#00afb9', 
  buttonBackground: '#f07167', 
  buttonText: '#fdfcdc', 
};

export default function AppHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo(a) ao</Text>
      
      <Text style={styles.appName}>Taste Hub! </Text>

      <Link href="/(tabs)" asChild>
        <TouchableOpacity style={styles.link} activeOpacity={0.8}>
          <Text style={styles.linkText}>Entrar</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background, 
    padding: 20,
  },

  title: {
    fontSize: 24,
    color: COLORS.secondaryText, 
    marginBottom: 5,
    textAlign: 'center',
  },

  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primaryText, 
    marginBottom: 30,
    textAlign: 'center',
  },

  link: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 25,
    backgroundColor: COLORS.buttonBackground, 
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  linkText: {
    color: COLORS.buttonText, 
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
  }

});