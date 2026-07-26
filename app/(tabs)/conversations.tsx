import { useState } from 'react';
import { Text, View, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ListOfConvos } from '../../src/components/ListOfConvos';
import { colors } from '../../src/styles/colors';

export default function Conversations() {
  const [text, onChangeText] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Conversations</Text>

      <View style={{ marginHorizontal: 30, position: 'relative', flex: 1 }}>
        <View>
          <TextInput
            style={styles.input}
            onChangeText={onChangeText}
            value={text}
            placeholder="search contacts"
          />
          <Ionicons
            name="search"
            size={24}
            color={colors.black}
            style={{ position: 'absolute', left: 12, top: 12 }}
          />
        </View>

        <ListOfConvos search={text} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.mainTheme },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 30,
  },
  input: {
    fontSize: 14,
    paddingVertical: 12,
    paddingLeft: 40,
    paddingRight: 16,
    borderRadius: 15,
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 9,
    elevation: 2,
  },
});
