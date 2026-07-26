import React from 'react';
import { View, FlatList, Image, Text, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';

export const FavoritedImages = () => {
  const { likedImages } = useSelector((state) => state.likedImages);
  const imageWidth = useWindowDimensions().width * 0.4;

  const renderItem = ({ item }) => (
    <Image
      style={{
        width: imageWidth,
        height: 130,
        borderRadius: 20,
        marginBottom: 32,
        borderColor: '#000000',
      }}
      source={{ uri: item.url }}
    />
  );

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
      <FlatList
        data={likedImages}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.itemId)}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        ListEmptyComponent={<Text>Aucune image likée.</Text>}
      />
    </View>
  );
};
