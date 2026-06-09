import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const jogos = [
  { id: 1, titulo: 'Rachão Sábado', local: 'Ginásio Central', vagas: 4, horario: 'Sáb 09:00' },
  { id: 2, titulo: 'Vôlei de Praia', local: 'Praia do Sul', vagas: 2, horario: 'Dom 07:00' },
  { id: 3, titulo: 'Treino Misto', local: 'AABB', vagas: 6, horario: 'Sex 19:00' },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🏐 SetPoint</Text>
      <Text style={styles.sub}>Jogos abertos perto de você</Text>

      {jogos.map((jogo) => (
        <View key={jogo.id} style={styles.card}>
          <Text style={styles.titulo}>{jogo.titulo}</Text>
          <Text style={styles.info}>📍 {jogo.local}</Text>
          <Text style={styles.info}>🕐 {jogo.horario}</Text>
          <Text style={styles.vagas}>🟢 {jogo.vagas} vagas disponíveis</Text>
          <TouchableOpacity style={styles.botao}>
            <Text style={styles.botaoTexto}>Entrar no jogo</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 20 },
  header: { color: '#e94560', fontSize: 28, fontWeight: 'bold', marginTop: 50 },
  sub: { color: '#aaa', fontSize: 14, marginBottom: 20 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 16 },
  titulo: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  info: { color: '#aaa', fontSize: 14, marginBottom: 4 },
  vagas: { color: '#4caf50', fontSize: 13, marginBottom: 12 },
  botao: { backgroundColor: '#e94560', borderRadius: 8, padding: 10, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
});