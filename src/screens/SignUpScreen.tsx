import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SignUpScreen({ navigation }: any) {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      Alert.alert('Қате', 'Барлық өрісті толтырыңыз (құпия сөз кемі 6 таңба)');
      return;
    }
    setBusy(true);
    const error = await signUp(name, email, password);
    setBusy(false);
    if (error) {
      Alert.alert('Қате', error);
    }
    // Сәтті болса, навигатор өзі басты экранға ауысады. reset керек емес.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Тіркелу</Text>
      <TextInput style={styles.input} placeholder="Аты-жөні" value={name} onChangeText={setName} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Құпия сөз"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.btn} onPress={onSubmit} disabled={busy}>
        <Text style={styles.btnText}>{busy ? '...' : 'Тіркелу'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
        <Text style={styles.link}>Аккаунтыңыз бар ма? Кіру</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB', padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: '#1B1F5E', marginBottom: 24 },
  input: {
    backgroundColor: '#fff', borderRadius: 12, borderWidth: 1.5, borderColor: '#1B1F5E',
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, marginBottom: 14,
  },
  btn: { backgroundColor: '#E5334B', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 6 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  link: { color: '#1B1F5E', textAlign: 'center', marginTop: 18, fontWeight: '600' },
});