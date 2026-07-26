import { Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListOfCards } from '../../src/components/ListOfCards';
import { colors } from '../../src/styles/colors';

export default function Feed() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>Feed</Text>
        <ListOfCards />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 24, fontFamily: 'Poppins_700Bold', marginTop: 10, marginBottom: 6 },
});
