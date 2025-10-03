import { Link, router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = {
  background: '#fdfcdc',       
  primaryText: '#0081a7',      
  secondaryText: '#00afb9',    
  cardBackground: '#FFFFFF',   
  buttonBackground: '#f07167', 
  buttonText: '#fdfcdc',       
  descriptionText: '#4a4a4a',  
};

export default function SalgadosScreen() {
  const receitas = [
    {
      nome: "Coxinha de Frango",
      imagem: "https://i.pinimg.com/1200x/95/c6/37/95c637aa3e388ae6aea01260008c5890.jpg",
      descricao: "Clássico salgado brasileiro, recheado de frango desfiado e cremoso.",
      slug: "coxinha-de-frango"
    },
    {
      nome: "Esfirra Aberta",
      imagem: "https://i.pinimg.com/736x/59/7f/8d/597f8d048d49f17b58e44fcd3db63f12.jpg",
      descricao: "Esfirra macia, aberta e recheada com carne temperada.",
      slug: "esfirra-aberta"
    },
    {
      nome: "Bolinho de Arroz",
      imagem: "https://i.pinimg.com/736x/a7/4c/94/a74c94f58d70ccd6cdf5695a2f08de5c.jpg",
      descricao: "Receita prática feita com arroz, crocante por fora e macia por dentro.",
      slug: "bolinho-de-arroz"
    },
    {
      nome: "Lasanha",
      imagem: "https://i.pinimg.com/1200x/67/d4/b0/67d4b0507f15718fac7e807546148b42.jpg",
      descricao: "Deliciosa massa em camadas com molho bolonhesa e muito queijo.",
      slug: "lasanha"
    },
  ];

  return (
    <ScrollView style={styles.container}>

      <TouchableOpacity onPress={() => { router.back(); }}>
        <Text style={styles.backLink}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Salgados</Text>

      {receitas.map((receita, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: receita.imagem }} style={styles.imagem} />
          
          <Text style={styles.nome}>{receita.nome}</Text>
          
          <Text style={styles.descricao}>{receita.descricao}</Text>

          <Link
            href={{
              pathname: "/receita/[nome]",
              params: { nome: receita.slug, origem: "salgados" }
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
    padding: 16,
  },

  backLink: {
    color: COLORS.primaryText,
    marginBottom: 15,
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
  },

  header: {
    fontSize: 28, 
    fontWeight: "bold",
    color: COLORS.primaryText, 
    marginTop: 10,
    marginBottom: 25,
    textAlign: "center",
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
  }

});