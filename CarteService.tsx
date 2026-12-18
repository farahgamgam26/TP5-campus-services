import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { Service } from '../data/services';

export function CarteService({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.id}`} asChild>
      <Pressable style={styles.card}>
        <Text style={styles.title}>{service.titre}</Text>
        <Text style={styles.meta}>{service.categorie} • {service.lieu}</Text>
        <Text style={styles.meta}>{service.horaires}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f4f6f9',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dce3ec',
  },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  meta: { fontSize: 13, color: '#444' },
});
