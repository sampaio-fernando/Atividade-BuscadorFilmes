import React, { useEffect, useState } from 'react';
import {View, Text, Image, ActivityIndicator, StyleSheet, 
ScrollView} from 'react-native';
import { API_KEY } from '@env';

export default function Detalhes({ route }) {
  const { id } = route.params;
  
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const buscarDetalhes = async () => {
      const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=pt-BR`;

      try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
          throw new Error("Falha ao buscar dados");
        }

        const dados = await resposta.json();
        setFilme(dados);

      } catch (e) {
        setErro("Não foi possível carregar os detalhes do filme.");
      } finally {
        setCarregando(false);
      }
    };

    buscarDetalhes();
  }, [id]);

  // Loading
  if (carregando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Carregando detalhes...</Text>
      </View>
    );
  }

  // Erro
  if (erro) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{erro}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>{filme.title}</Text>

      {filme.poster_path && (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${filme.poster_path}` }}
          style={styles.poster}
        />
      )}

      <Text style={styles.info}>
        <Text style={styles.label}>Lançamento: </Text>
        {filme.release_date}
      </Text>

      <Text style={styles.info}>
        <Text style={styles.label}>Avaliação: </Text>
         {filme.vote_average.toFixed(1)}
      </Text>

      <Text style={styles.overview}>{filme.overview}</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#444',
  },

  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#222',
  },

  poster: {
    width: 300,
    height: 450,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 5,
  },

  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },

  label: {
    fontWeight: 'bold',
  },

  overview: {
    fontSize: 15,
    marginTop: 20,
    textAlign: 'justify',
    lineHeight: 22,
    color: '#444',
  },
});
