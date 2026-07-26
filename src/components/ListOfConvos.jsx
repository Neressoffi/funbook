import React, { useState, useEffect } from 'react';
import { View, FlatList, Text } from 'react-native';
import { ConversationItem } from './ConversationItem';
import { Loading } from './Loading';
import { requestBase } from '../utils/constants';
import { useUserList, findUser } from '../context/UserListContext';

export const ListOfConvos = ({ search = '' }) => {
  const [conversationsList, setConversationsList] = useState(null);
  const userList = useUserList();

  async function fetchConversationData() {
    try {
      const response = await fetch(requestBase + '/conversations.json');
      setConversationsList(await response.json());
    } catch (error) {
      console.log('conversations fetch error', error.message);
      setConversationsList([]);
    }
  }

  useEffect(() => {
    fetchConversationData();
  }, []);

  if (!conversationsList) {
    return <Loading message="Loading conv list..." />;
  }

  
  const filtered = conversationsList.filter((convo) => {
    if (!search) return true;
    const user = findUser(userList, convo.userId);
    return user?.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <View style={{ paddingTop: 30, marginTop: 30, marginBottom: 50 }}>
      <FlatList
        data={filtered}
        renderItem={({ item }) => <ConversationItem item={item} />}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        contentContainerStyle={{ paddingBottom: 260 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center' }}>Aucune conversation.</Text>}
      />
    </View>
  );
};
