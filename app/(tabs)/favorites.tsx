import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListOfFavorites } from '../../src/components/ListOfFavorites';
import { colors } from '../../src/styles/colors';

export default function Favorites() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>Favorites</Text>
        <ListOfFavorites />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 24, fontFamily: 'Poppins_700Bold', marginTop: 10, marginBottom: 18 },
});
