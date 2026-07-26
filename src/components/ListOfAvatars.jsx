import React from 'react';
import { View, FlatList, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ListHeaderComponent } from './ListHeaderComponent';
import { useUserList } from '../context/UserListContext';

export const ListOfAvatars = () => {
  const userList = useUserList();
  const router = useRouter();

  const renderItem = ({ item }) => (
    <Pressable onPress={() => router.push(`/user/${item.id}`)}>
      <Image
        style={{ height: 56, width: 56, borderRadius: 28, marginRight: 30 }}
        source={{ uri: item.url }}
      />
    </Pressable>
  );

  return (
    <View
      style={{
        zIndex: 100,
        paddingVertical: 30,
        paddingLeft: 20,
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderRadius: 20,
        marginBottom: 24,
      }}
    >
      <FlatList
        data={userList ?? []}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        horizontal
        ListHeaderComponent={<ListHeaderComponent />}
        showsHorizontalScrollIndicator={false}
        snapToInterval={86}
        decelerationRate="fast"
      />
    </View>
  );
};
