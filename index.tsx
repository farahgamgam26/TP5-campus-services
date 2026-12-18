import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function AccueilScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusServices</Text>
      <Link href="/services" style={styles.link}>Voir les services</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  link: { color: '#003796', fontSize: 16, textDecorationLine: 'underline' },
});
