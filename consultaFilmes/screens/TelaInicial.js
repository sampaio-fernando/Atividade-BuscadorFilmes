import React, { useState } from 'react';
import { View, Text, TextInput, ActivityIndicator, StyleSheet,
TouchableOpacity, FlatList } from 'react-native';
import { API_KEY } from '@env';

export default function TelaInicial({ navigation }) {
  const [termoBusca, setTermoBusca] = useState('');
  const [resultados, setResultados] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const buscarFilme = async () => {
    if (!termoBusca.trim()) {
      setErro("Digite algo para buscar!");
      return;
    }

    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      termoBusca
    )}`;

    setCarregando(true);
    setErro('');
    setResultados([]);

    try {
      const resposta = await fetch(url);
      const dados = await resposta.json();

      if (!dados.results || dados.results.length === 0) {
        setErro('Nenhum filme encontrado.');
      } else {
        setResultados(dados.results);
      }
    } catch (e) {
      setErro('Erro ao buscar filmes. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Buscar Filmes</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do filme"
        placeholderTextColor="#888"
        value={termoBusca}
        onChangeText={setTermoBusca}
        onSubmitEditing={buscarFilme}
      />

      <TouchableOpacity style={styles.btn} onPress={buscarFilme}>
        <Text style={styles.btnText}>Buscar</Text>
      </TouchableOpacity>

      {carregando && (
        <ActivityIndicator size="large" color="#6200ee" style={{ marginTop: 20 }} />
      )}

      {erro !== '' && <Text style={styles.error}>{erro}</Text>}

      <FlatList
        data={resultados}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingTop: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detalhes', { id: item.id })}
          >
            <Text style={styles.movieTitle}>{item.title}</Text>
            <Text style={styles.movieDate}>
              Lançamento: {item.release_date || 'Não informado'}
            </Text>
            <Text style={styles.movieOverview} numberOfLines={3}>
              {item.overview || 'Sem sinopse disponível.'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#E8EAF6',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1A237E',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 0,
    padding: 14,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 2,
  },
  btn: {
    backgroundColor: '#3949AB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  error: {
    marginTop: 15,
    color: 'red',
    textAlign: 'center',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  movieDate: {
    fontSize: 14,
    color: '#555',
  },
  movieOverview: {
    fontSize: 14,
    marginTop: 5,
    color: '#444',
  },
});
