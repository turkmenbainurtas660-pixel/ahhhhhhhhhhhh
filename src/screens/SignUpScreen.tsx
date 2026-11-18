import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, font, hard } from '../constants/colors';

export default function SignUpScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Аккаунт{'\n'}ашу</Text>
      <Text style={styles.sub}>Үш өрісті толтырсаңыз болды</Text>

      <Text style={styles.label}>Пайдаланушы аты</Text>
      <TextInput style={styles.input} value={username} onChangeText={setUsername} />

      <Text style={styles.label}>Электрондық пошта</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

      <Text style={styles.label}>Құпиясөз</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.btn} onPress={() => navigation.replace('Main')} activeOpacity={0.9}>
        <Text style={styles.btnText}>Тіркелу</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>
          Аккаунтыңыз бар ма? <Text style={{ color: colors.accent }}>Кіру</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 26, justifyContent: 'center' },
  title: { fontSize: 38, lineHeight: 44, letterSpacing: -1.2, color: colors.ink, fontFamily: font.bold },
  sub: { color: colors.muted, marginTop: 10, marginBottom: 24, fontFamily: font.reg },
  label: { color: colors.ink, marginTop: 18, fontSize: 13, fontFamily: font.bold },
  input: { borderBottomWidth: 2, borderBottomColor: colors.ink, paddingVertical: 10, fontSize: 17, color: colors.ink, fontFamily: font.reg },
  btn: { backgroundColor: colors.accent, paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 40, borderWidth: 1.5, borderColor: colors.ink, ...hard },
  btnText: { color: colors.onAccent, fontSize: 18, fontFamily: font.bold },
  link: { marginTop: 28, color: colors.ink, fontFamily: font.bold },
});
