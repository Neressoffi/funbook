import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { addPost } from '../../src/store/postsSlice';
import { colors } from '../../src/styles/colors';

export default function AddPost() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.user);

  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const publish = () => {
    if (!image) {
      Alert.alert('Choisissez une photo avant de publier');
      return;
    }

    dispatch(
      addPost({
        itemId: Date.now(),
      
        authorId: profile?.id ?? 3,
        timeStamp: 'just now',
        url: image,
        likes: '0',
        conversations: '0',
      })
    );

    setImage(null);
    router.push('/feed');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.inner}>
        <Text style={styles.title}>AddPost</Text>

        <Pressable style={styles.picker} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.preview} />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="image-outline" size={44} color={colors.grey} />
              <Text style={styles.placeholderText}>Choisir une photo</Text>
            </View>
          )}
        </Pressable>

        <Pressable style={styles.button} onPress={publish}>
          <Text style={styles.buttonText}>Publier</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 24, fontFamily: 'Poppins_700Bold', marginTop: 10, marginBottom: 18 },
  picker: { height: 288, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.mainTheme },
  preview: { width: '100%', height: '100%' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  placeholderText: { color: colors.grey, fontFamily: 'Poppins_400Regular' },
  button: {
    marginTop: 24,
    height: 52,
    borderRadius: 15,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: colors.white, fontFamily: 'Poppins_700Bold', fontSize: 16 },
});
