import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Onboarding'), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.apple}>🍎</Text>
      <Text style={styles.title}>nectar</Text>
      <View style={styles.tag}>
        <Text style={styles.sub}>азық-түлік жеткізу</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.butter, alignItems: 'flex-start', justifyContent: 'flex-end', padding: 30, paddingBottom: 80 },
  apple: { fontSize: 72, marginBottom: 6 },
  title: { fontSize: 72, color: colors.ink, letterSpacing: -3, fontFamily: 'Poppins_600SemiBold' },
  tag: { backgroundColor: colors.ink, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginTop: 6 },
  sub: { fontSize: 14, color: colors.butter, fontFamily: 'Poppins_400Regular' },
});
