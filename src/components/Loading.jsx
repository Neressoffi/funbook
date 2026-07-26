import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from '../styles/colors';

export const Loading = ({ message = 'Loading...' }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 }}>
    <ActivityIndicator size="large" color={colors.accentStroke} />
    <Text style={{ color: colors.grey }}>{message}</Text>
  </View>
);
