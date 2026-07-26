import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserList, findUser } from '../context/UserListContext';
import { colors } from '../styles/colors';

export const Card = ({ item }) => {
  const router = useRouter();
  const userList = useUserList();
  const author = findUser(userList, item.authorId);

  return (
    <Pressable onPress={() => router.push(`/image/${item.itemId}`)}>
      <View style={styles.card}>
        <Image style={styles.image} source={{ uri: item.url }} />

        {author && (
          <View style={styles.author}>
            <Image style={styles.avatar} source={{ uri: author.url }} />
            <View>
              <Text style={styles.name}>{author.name}</Text>
              <Text style={styles.time}>{item.timeStamp}</Text>
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 288,
    borderRadius: 20,
    marginBottom: 32,
    overflow: 'hidden',
    backgroundColor: colors.mainTheme,
  },
  image: { width: '100%', height: '100%' },
  author: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: { width: 36, height: 36, borderRadius: 20, marginRight: 8 },
  name: { color: colors.white, fontSize: 12, fontFamily: 'Poppins_700Bold' },
  time: { color: '#D8D8D8', fontSize: 12, fontFamily: 'Poppins_400Regular' },
});
