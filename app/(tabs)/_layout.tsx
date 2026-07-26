import { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import Ionicons from '@expo/vector-icons/Ionicons';
import { fetchPosts } from '../../src/store/postsSlice';
import { fetchLikedImages } from '../../src/store/likedImagesSlice';
import { fetchProfile } from '../../src/store/userSlice';
import { colors } from '../../src/styles/colors';

export default function TabsLayout() {
  const dispatch = useDispatch();


  useEffect(() => {
    dispatch(fetchPosts());
    dispatch(fetchLikedImages());
    dispatch(fetchProfile());
  }, [dispatch]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accentStroke,
        tabBarInactiveTintColor: colors.black,
        tabBarStyle: { height: 64, paddingBottom: 8, paddingTop: 8 },
        tabBarLabelStyle: { fontSize: 11, fontFamily: 'Poppins_400Regular' },
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          title: 'Feed',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="conversations"
        options={{
          title: 'Conversations',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'chatbox' : 'chatbox-outline'} size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="addpost"
        options={{
          title: 'AddPost',
          tabBarIcon: () => (
            <View
              style={{
                position: 'absolute',
                backgroundColor: colors.black,
                padding: 12,
                bottom: -6,
                borderRadius: 30,
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 6,
              }}
            >
              <Ionicons name="add-circle-outline" color={colors.white} size={34} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? 'person-circle' : 'person-circle-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
