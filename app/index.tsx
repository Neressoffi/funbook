import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { login } from '../src/store/userSlice';
import { requestBase } from '../src/utils/constants';
import { colors } from '../src/styles/colors';

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [credentials, setCredentials] = useState(null);
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');


  useEffect(() => {
    fetch(requestBase + '/login.json')
      .then((response) => response.json())
      .then(setCredentials)
      .catch((error) => console.log('login fetch error', error.message));
  }, []);

  const handleLogin = () => {
    if (credentials && userName.trim() !== credentials.userName) {
      Alert.alert('Identifiants incorrects', `Essayez « ${credentials.userName} ».`);
      return;
    }
    dispatch(login(userName || credentials?.userName));
    router.replace('/feed');
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.brand}>FunBook</Text>
        <Text style={styles.subtitle}>Connectez-vous à votre compte</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder={credentials ? `Nom d'utilisateur (${credentials.userName})` : "Nom d'utilisateur"}
          autoCapitalize="none"
          value={userName}
          onChangeText={setUserName}
        />

        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>

        <Text style={styles.link}>Mot de passe oublié ?</Text>
        <Text style={styles.center}>Vous n'avez pas encore de compte ?</Text>
        <Text style={styles.link}>Créer un compte</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: colors.white },
  titleContainer: { alignItems: 'center', marginBottom: 40, gap: 10 },
  brand: { fontSize: 40, fontFamily: 'Poppins_700Bold' },
  subtitle: { color: colors.grey, fontFamily: 'Poppins_400Regular' },
  form: { gap: 15 },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    height: 55,
    backgroundColor: colors.accentStroke,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: colors.white, fontFamily: 'Poppins_700Bold' },
  link: { color: colors.accentStroke, textAlign: 'center', marginTop: 10 },
  center: { textAlign: 'center', marginTop: 10, color: colors.grey },
});
