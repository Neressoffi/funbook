import React from 'react';
import { View, Pressable, Image, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserList, findUser } from '../context/UserListContext';
import { colors } from '../styles/colors';

export const ConversationItem = ({ item }) => {
  const router = useRouter();
  const userList = useUserList();
  const user = findUser(userList, item.userId);

  if (!user) return null;

  return (
    <Pressable
      onPress={() => router.push(`/messages/${item.id}?userId=${item.userId}`)}
      style={{
        height: 103,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 33,
        marginBottom: 16,
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'row',
      }}
    >
      <View
        style={{
          width: 67,
          height: 67,
          borderRadius: 35,
          borderColor: colors.black,
          borderWidth: 1,
          marginHorizontal: 17,
        }}
      >
        <Image
          style={{ width: 61, height: 61, borderRadius: 35, marginTop: 2, marginLeft: 2 }}
          source={{ uri: user.url }}
        />
      </View>

      <View style={{ flex: 1, paddingRight: 16 }}>
        <Text style={{ fontSize: 14, paddingBottom: 9, fontFamily: 'Poppins_700Bold' }}>
          {user.name}
        </Text>
        <Text
          style={{ color: '#656565', fontSize: 13, fontFamily: 'Poppins_400Regular' }}
          numberOfLines={2}
        >
          {item.text}
        </Text>
      </View>
    </Pressable>
  );
};
