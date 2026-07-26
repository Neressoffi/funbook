import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { useUserList, findUser } from '../../src/context/UserListContext';
import { colors } from '../../src/styles/colors';

export default function UserDetailsModal() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const userList = useUserList();
  const { posts } = useSelector((state) => state.posts);
  const { profile } = useSelector((state) => state.user);
  const { height, width } = useWindowDimensions();

  const user = findUser(userList, id);


  const authorPosts = posts.filter((post) => String(post.authorId) === String(id));
  const imageList = authorPosts.length > 0 ? authorPosts : profile?.addedImages ?? [];

  const renderItem = ({ item }) => (
    <Image
      style={{
        height: height * 0.6,
        width: width * 0.75,
        borderRadius: 20,
        marginRight: 30,
      }}
      source={{ uri: item.url }}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Pressable onPress={() => router.back()} style={styles.backRow}>
        <Ionicons name="chevron-back-outline" size={30} color={colors.black} />
        <Text style={styles.backText}>Go back</Text>
      </Pressable>

      <View style={styles.identity}>
        <View style={styles.avatarRing}>
          <Image source={{ uri: user?.url }} style={styles.avatar} />
        </View>
        <Text style={styles.name}>{user?.name}</Text>
      </View>

      <FlatList
        data={imageList}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.itemId ?? item.id)}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={width * 0.825}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 20 },
  backRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  backText: { fontFamily: 'Poppins_400Regular', fontSize: 18, marginLeft: 3 },
  identity: {
    paddingTop: 20,
    paddingLeft: 20,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderColor: colors.black,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { height: 67, width: 67, borderRadius: 34 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 19, marginLeft: 30 },
});
