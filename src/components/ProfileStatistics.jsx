import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export const ProfileStatistics = () => {
  const { profile } = useSelector((state) => state.user);

  return (
    <View
      style={{
        paddingTop: 70,
        paddingHorizontal: 20,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-evenly',
      }}
    >
      <View style={styles.general}>
        <Text style={styles.headerText}>Posts</Text>
        <Text style={styles.stats}>{profile?.postsNumber ?? '-'}</Text>
      </View>
      <View style={styles.general}>
        <Text style={styles.headerText}>Followers</Text>
        <Text style={styles.stats}>
          {profile ? profile.followersNumber.toLocaleString('en-US') : '-'}
        </Text>
      </View>
      <View style={styles.general}>
        <Text style={styles.headerText}>Follows</Text>
        <Text style={styles.stats}>{profile?.followsNumber ?? '-'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  general: { alignItems: 'center' },
  headerText: { fontSize: 16, fontFamily: 'Poppins_400Regular' },
  stats: { fontFamily: 'Poppins_700Bold', fontSize: 25 },
});
