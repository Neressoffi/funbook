import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { Card } from './Card';
import { Loading } from './Loading';

export const ListOfFavorites = () => {
  const { likedImages, loading } = useSelector((state) => state.likedImages);

  if (loading) {
    return <Loading message="loading image list..." />;
  }


  const reversed = [...likedImages].reverse();

  return (
    <FlatList
      data={reversed}
      renderItem={({ item }) => <Card item={item} />}
      keyExtractor={(item) => String(item.itemId)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
      snapToInterval={312}
      decelerationRate="fast"
      ListEmptyComponent={
        <View style={{ paddingTop: 60, alignItems: 'center' }}>
          <Text>Aucun favori. Likez une photo depuis le Feed.</Text>
        </View>
      }
    />
  );
};
