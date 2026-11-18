import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, hard } from '../constants/colors';

const emojis = ['🍎', '🥖', '🥛', '🥕', '🍋', '🧀'];

export default function OnboardingScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.wall}>
        {emojis.map((e, i) => (
          <View key={e} style={[styles.tile, { backgroundColor: i % 3 === 0 ? colors.butter : i % 3 === 1 ? colors.sky : '#FFD0D6' }]}>
            <Text style={{ fontSize: 44 }}>{e}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.title}>Дүкенге бармай-ақ, сөмкеңіз толады.</Text>
      <Text style={styles.desc}>Алматыдағы жергілікті дүкендерден тапсырыс беріңіз — бір сағатта есігіңізде.</Text>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.replace('SignIn')} activeOpacity={0.9}>
        <Text style={styles.btnText}>Бастау</Text>
        <Ionicons name="arrow-forward" size={22} color={colors.onAccent} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 24 },
  wall: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between', marginBottom: 28 },
  tile: { width: '31%', height: '47%', borderRadius: 14, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 32, lineHeight: 38, color: colors.ink, letterSpacing: -1, fontFamily: font.bold },
  desc: { color: colors.muted, marginTop: 12, marginBottom: 26, lineHeight: 22, fontFamily: font.reg },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.accent, paddingVertical: 18, paddingHorizontal: 24, borderRadius: 12, borderWidth: 1.5, borderColor: colors.ink, ...hard },
  btnText: { color: colors.onAccent, fontSize: 18, fontFamily: font.bold },
});
