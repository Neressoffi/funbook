import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import { likeImage, unLikeImage } from '../../src/store/likedImagesSlice';
import { colors } from '../../src/styles/colors';

export default function ImageDetailsModal() {
  const { itemId } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const { posts } = useSelector((state) => state.posts);
  const { likedImages } = useSelector((state) => state.likedImages);
  const { profile } = useSelector((state) => state.user);


  const imageItem =
    posts.find((post) => String(post.itemId) === String(itemId)) ??
    likedImages.find((image) => String(image.itemId) === String(itemId));

  if (!imageItem) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 80 }}>Image introuvable.</Text>
      </View>
    );
  }

  const isCurrentImageLiked =
    likedImages.filter((image) => String(image.itemId) === String(imageItem.itemId)).length > 0;

  const onToggleLike = () => {
    if (isCurrentImageLiked) {
      dispatch(unLikeImage(imageItem));
    } else {
      dispatch(likeImage(imageItem));
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Pressable onPress={() => router.back()} style={styles.backRow}>
        <Ionicons name="chevron-back-outline" size={30} color={colors.black} />
        <Text style={styles.backText}>Go back</Text>
      </Pressable>

      <Image style={styles.image} source={{ uri: imageItem.url }} />

      <View style={styles.panel}>
        <View style={styles.stats}>
          <View style={styles.general}>
            <Text style={styles.headerText}>Likes</Text>
            <Text style={styles.statsValue}>{imageItem.likes ?? 0}</Text>
          </View>
          <View style={styles.general}>
            <Text style={styles.headerText}>Conversations</Text>
            <Text style={styles.statsValue}>{imageItem.conversations ?? 0}</Text>
          </View>
          <View style={styles.general}>
            <Text style={styles.headerText}>Follows</Text>
            <Text style={styles.statsValue}>{profile?.followsNumber ?? 128}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onToggleLike}>
            <Ionicons
              name={isCurrentImageLiked ? 'heart' : 'heart-outline'}
              size={40}
              color={isCurrentImageLiked ? colors.accentStroke : colors.black}
            />
          </Pressable>
          <Pressable onPress={onToggleLike}>
            <Ionicons
              name={isCurrentImageLiked ? 'bookmark' : 'bookmark-outline'}
              size={40}
              color={isCurrentImageLiked ? colors.accentStroke : colors.black}
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 20 },
  backRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 20 },
  backText: { fontFamily: 'Poppins_400Regular', fontSize: 18, marginLeft: 3 },
  image: { width: '100%', height: 288 },
  panel: {
    flex: 1,
    backgroundColor: colors.mainTheme,
    borderTopLeftRadius: 220,
    borderTopRightRadius: 220,
    paddingTop: 70,
  },
  stats: { flexDirection: 'row', width: '100%', justifyContent: 'space-evenly' },
  general: { alignItems: 'center' },
  headerText: { fontSize: 16, fontFamily: 'Poppins_400Regular' },
  statsValue: { fontFamily: 'Poppins_700Bold', fontSize: 25 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignSelf: 'center',
    marginTop: 40,
    width: '40%',
  },
});
