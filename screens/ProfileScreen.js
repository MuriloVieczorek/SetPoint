import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>👤 Meu Perfil</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>M</Text>
      </View>

      <Text style={styles.nome}>Murilo</Text>
      <Text style={styles.cidade}>📍 Umuarama, PR</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Informações</Text>
        <View style={styles.linha}>
          <Text style={styles.label}>Posição</Text>
          <Text style={styles.valor}>Levantador</Text>
        </View>
        <View style={styles.linha}>
          <Text style={styles.label}>Nível</Text>
          <Text style={styles.valor}>Intermediário</Text>
        </View>
        <View style={styles.linha}>
          <Text style={styles.label}>Jogos</Text>
          <Text style={styles.valor}>12 partidas</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Histórico recente</Text>
        <Text style={styles.historico}>🏐 Rachão Sábado — confirmado</Text>
        <Text style={styles.historico}>🏐 Vôlei Misto — confirmado</Text>
        <Text style={styles.historico}>🏐 Treino Avançado — confirmado</Text>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => Alert.alert('Em breve!', 'Edição de perfil disponível na próxima versão.')}
      >
        <Text style={styles.botaoTexto}>Editar perfil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 20 },
  header: { color: '#e94560', fontSize: 26, fontWeight: 'bold', marginTop: 50, marginBottom: 20 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e94560', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  avatarTexto: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  nome: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
  cidade: { color: '#aaa', fontSize: 14, textAlign: 'center', marginBottom: 24 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 16 },
  cardTitulo: { color: '#e94560', fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { color: '#aaa', fontSize: 14 },
  valor: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  historico: { color: '#aaa', fontSize: 14, marginBottom: 6 },
  botao: { backgroundColor: '#e94560', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 40 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});