import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import React from 'react';

const COLORS = {
  background: '#fdfcdc',       
  primaryText: '#0081a7',      
  secondaryText: '#00afb9',    
  cardBackground: '#FFFFFF',   
  buttonBackground: '#f07167', 
  buttonText: '#fdfcdc',       
  descriptionText: '#4a4a4a',  
};

export default function DocesScreen() {
  const receitas = [
    {
      nome: "Surpresa de Uva",
      imagem: "https://i.pinimg.com/1200x/66/63/f2/6663f282982990e691e15614209258bf.jpg",
      descricao: "Docinho com uvas verdes cobertas de brigadeiro branco.",
      slug: "surpresa-de-uva"
    },
    {
      nome: "Palha Italiana",
      imagem: "https://i.pinimg.com/1200x/7a/af/54/7aaf54dd546b952a9757dd5127be471b.jpg",
      descricao: "Clássica mistura de brigadeiro com biscoito maisena quebradinho.",
      slug: "palha-italiana"
    },
    {
      nome: "Tortinha de Limão",
      imagem: "https://i.pinimg.com/736x/e7/36/22/e736229ccdfda6d5aa97d2b8d72fe664.jpg",
      descricao: "Massa crocante com recheio de limão e cobertura de merengue.",
      slug: "tortinha-de-limao"
    },
    {
      nome: "Tiramisu",
      imagem: "https://i.pinimg.com/736x/0e/c2/89/0ec289492947872976c5c52215280faa.jpg",
      descricao: "Sobremesa italiana com camadas de biscoito, café e creme mascarpone.",
      slug: "tiramisu"
    }
  ];

  return (
    <ScrollView style={styles.container}>
      
      <TouchableOpacity onPress={() => { router.back(); }}>
        <Text style={styles.backLink}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Doces</Text>

      {receitas.map((receita, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: receita.imagem }} style={styles.imagem} />
          
          <Text style={styles.nome}>{receita.nome}</Text>
          
          <Text style={styles.descricao}>{receita.descricao}</Text>

          <Link
            href={{
              pathname: "/receita/[nome]",
              params: { nome: receita.slug, origem: "doces" }
            }}
            style={styles.link}
          >
            Ver Receita
          </Link>
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background, 
    padding: 16 
  },
  
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.primaryText, 
    marginTop: 10,
    marginBottom: 25,
    textAlign: "center",
  },

  backLink: {
    color: COLORS.primaryText,
    marginBottom: 15,
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
  },

  card: {
    backgroundColor: COLORS.cardBackground, 
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    alignItems: "center",
  },

  imagem: { 
    width: "100%", 
    height: 180, 
    borderRadius: 10, 
    marginBottom: 12,
    resizeMode: 'cover',
  },

  nome: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 6, 
    color: COLORS.secondaryText, 
    textAlign: "center",
  },

  descricao: { 
    fontSize: 14, 
    textAlign: "center", 
    color: COLORS.descriptionText, 
    marginBottom: 15,
  },

  link: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: COLORS.buttonBackground, 
    color: COLORS.buttonText, 
    borderRadius: 8,
    fontSize: 16,
    fontWeight: '700',
  },
});