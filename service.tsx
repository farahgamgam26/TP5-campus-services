import { FlatList, StyleSheet, View } from 'react-native';
import { CarteService } from '../../components/CarteService';
import { services } from '../../data/services';

export default function ServicesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteService service={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
});
