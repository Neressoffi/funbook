import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ListOfMessages } from '../../src/components/ListOfMessages';
import { useUserList, findUser } from '../../src/context/UserListContext';
import { colors } from '../../src/styles/colors';

export default function Messages() {
  const { id, userId } = useLocalSearchParams();
  const router = useRouter();
  const userList = useUserList();
  const user = findUser(userList, userId);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={{ padding: 4 }}>
          <Ionicons name="arrow-back" size={26} color={colors.black} />
        </Pressable>

        <View style={styles.avatarRing}>
          <Image source={{ uri: user?.url }} style={styles.avatar} />
        </View>

        <Text style={styles.name}>{user?.name}</Text>
      </View>

      <ListOfMessages conversationId={id} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    backgroundColor: colors.mainTheme,
    paddingBottom: 30,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
  },
  avatarRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderColor: colors.black,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { width: 78, height: 78, borderRadius: 40 },
  name: { fontSize: 18, fontFamily: 'Poppins_400Regular' },
});
