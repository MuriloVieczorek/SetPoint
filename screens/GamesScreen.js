import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

const partidas = [
  { id: 1, titulo: 'Rachão Domingo', local: 'Ginásio Municipal', nivel: 'Intermediário', hora: 'Dom 08:00', confirmados: 8 },
  { id: 2, titulo: 'Vôlei Misto', local: 'Parque Central', nivel: 'Iniciante', hora: 'Sáb 10:00', confirmados: 5 },
  { id: 3, titulo: 'Treino Avançado', local: 'Clube Atlético', nivel: 'Avançado', hora: 'Qua 19:30', confirmados: 10 },
  { id: 4, titulo: 'Pelada na Areia', local: 'Praça da Juventude', nivel: 'Todos', hora: 'Sex 17:00', confirmados: 3 },
];

const cores = {
  'Iniciante': '#4caf50',
  'Intermediário': '#ff9800',
  'Avançado': '#e94560',
  'Todos': '#2196f3',
};

export default function GamesScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📋 Partidas Abertas</Text>
      <Text style={styles.sub}>Encontre um jogo e confirme presença</Text>

      {partidas.map((p) => (
        <View key={p.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.titulo}>{p.titulo}</Text>
            <Text style={[styles.nivel, { backgroundColor: cores[p.nivel] }]}>{p.nivel}</Text>
          </View>
          <Text style={styles.info}>📍 {p.local}</Text>
          <Text style={styles.info}>🕐 {p.hora}</Text>
          <Text style={styles.info}>✅ {p.confirmados} confirmados</Text>
          <TouchableOpacity
            style={styles.botao}
            onPress={() => Alert.alert('Presença confirmada!', `Você entrou em: ${p.titulo}`)}
          >
            <Text style={styles.botaoTexto}>Confirmar presença</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 20 },
  header: { color: '#e94560', fontSize: 26, fontWeight: 'bold', marginTop: 50 },
  sub: { color: '#aaa', fontSize: 14, marginBottom: 20 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  titulo: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  nivel: { color: '#fff', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  info: { color: '#aaa', fontSize: 14, marginBottom: 4 },
  botao: { backgroundColor: '#e94560', borderRadius: 8, padding: 10, alignItems: 'center', marginTop: 10 },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
});