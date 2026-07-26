import React from 'react';
import { View, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export const ListHeaderComponent = () => {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push('/addpost')}>
      <View style={{ width: 56, height: 56, marginRight: 30 }}>
        <LinearGradient
          colors={['#FFE1E0', '#E1F6F4']}
          style={{
            borderRadius: 28,
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Ionicons name="add" size={30} color="#000000" />
        </LinearGradient>
      </View>
    </Pressable>
  );
};
