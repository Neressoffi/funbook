import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { store } from '../src/store';
import { UserListProvider } from '../src/context/UserListContext';
import { Loading } from '../src/components/Loading';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });

  if (!fontsLoaded) {
    return <Loading message="Loading fonts..." />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <UserListProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="messages/[id]" />
              <Stack.Screen name="user/[id]" options={{ presentation: 'modal' }} />
              <Stack.Screen name="image/[itemId]" options={{ presentation: 'modal' }} />
            </Stack>
          </UserListProvider>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
