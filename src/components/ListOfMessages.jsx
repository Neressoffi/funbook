import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { Loading } from './Loading';
import { requestBase } from '../utils/constants';
import { colors } from '../styles/colors';

export const ListOfMessages = ({ conversationId }) => {
  const [messages, setMessages] = useState(null);

  async function fetchMessages() {
    try {
      const response = await fetch(requestBase + '/messages/' + conversationId + '.json');
      if (!response.ok) throw new Error('not found');
      setMessages(await response.json());
    } catch (error) {
      console.log('messages fetch error', error.message);
      setMessages({ messages: [] });
    }
  }

  useEffect(() => {
    fetchMessages();
  }, [conversationId]);

  if (!messages) {
    return <Loading message="loading message..." />;
  }

  const renderItem = ({ item }) => (
    <View style={[styles.text, item.type === 'from' ? styles.textTo : styles.textFrom]}>
      <Text style={{ fontSize: 14 }}>{item.text}</Text>
    </View>
  );

  return (
    <View style={{ paddingHorizontal: 20, flex: 1 }}>
      <FlatList
        data={messages.messages}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        inverted
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', color: colors.grey }}>
            Pas encore de message dans cette conversation.
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    backgroundColor: colors.bubble,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 10,
    maxWidth: '65%',
    marginVertical: 14,
  },

  textTo: { borderTopRightRadius: 20, alignSelf: 'flex-start' },
  textFrom: { borderTopLeftRadius: 20, alignSelf: 'flex-end' },
});
