import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { Card } from './Card';
import { ListOfAvatars } from './ListOfAvatars';
import { Loading } from './Loading';

export const ListOfCards = () => {
  const { posts, loading } = useSelector((state) => state.posts);

  if (loading) {
    return <Loading message="Loading cardList..." />;
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={posts}
        renderItem={({ item }) => <Card item={item} />}
        keyExtractor={(item) => String(item.itemId)}
        ListHeaderComponent={<ListOfAvatars />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 40 }}>Aucun post.</Text>
        }
      />
    </View>
  );
};
