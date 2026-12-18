import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos - CampusServices</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
});
