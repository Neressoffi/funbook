import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { ProfileStatistics } from '../../src/components/ProfileStatistics';
import { AddedImages } from '../../src/components/AddedImages';
import { FavoritedImages } from '../../src/components/FavoritedImages';
import { Loading } from '../../src/components/Loading';
import { useUserList, findUser } from '../../src/context/UserListContext';
import { colors } from '../../src/styles/colors';

export default function Profile() {
  const { profile, loading } = useSelector((state) => state.user);
  const userList = useUserList();
  const [tab, setTab] = useState('added');

  if (loading || !profile) {
    return <Loading message="Loading profile..." />;
  }

  const me = findUser(userList, profile.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.hero}>
          <View style={styles.avatarRing}>
            <Image source={{ uri: me?.url }} style={styles.avatar} />
          </View>
          <Text style={styles.name}>{me?.name ?? 'John Doe'}</Text>
          <Text style={styles.handle}>
            @{(me?.name ?? 'John Doe').toLowerCase().replace(/\s/g, '')}
          </Text>
        </View>

        <ProfileStatistics />

        <View style={styles.tabs}>
          <Pressable style={{ alignItems: 'center' }} onPress={() => setTab('added')}>
            <Ionicons
              name="image-outline"
              color={tab === 'added' ? colors.accentStroke : colors.black}
              size={30}
            />
          </Pressable>
          <Pressable style={{ alignItems: 'center' }} onPress={() => setTab('liked')}>
            <Ionicons
              name="bookmark-outline"
              color={tab === 'liked' ? colors.accentStroke : colors.black}
              size={30}
            />
          </Pressable>
        </View>

        {tab === 'added' ? <AddedImages /> : <FavoritedImages />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: {
    backgroundColor: colors.mainTheme,
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 50,
    borderBottomLeftRadius: 220,
    borderBottomRightRadius: 220,
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderColor: colors.black,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { width: 87, height: 87, borderRadius: 44 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 26, marginTop: 30 },
  handle: { fontFamily: 'Poppins_400Regular', fontSize: 16, marginTop: 10 },
  tabs: {
    marginTop: 40,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-evenly',
  },
});
