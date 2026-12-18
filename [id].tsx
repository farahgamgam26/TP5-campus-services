import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { services } from '../../data/services';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Service introuvable</Text>
        <Pressable style={styles.btn} onPress={() => router.replace('/services')}>
          <Text style={styles.btnText}>Retour aux services</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{service.titre}</Text>
      <Text style={styles.line}>Catégorie : {service.categorie}</Text>
      <Text style={styles.line}>Lieu : {service.lieu}</Text>
      <Text style={styles.line}>Horaires : {service.horaires}</Text>
      <Text style={styles.desc}>{service.description}</Text>

      <Pressable
        style={styles.btn}
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/services'))}
      >
        <Text style={styles.btnText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  line: { fontSize: 15, marginBottom: 6 },
  desc: { fontSize: 15, marginTop: 10, marginBottom: 20, color: '#333' },
  btn: { backgroundColor: '#003796', padding: 12, borderRadius: 8, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
