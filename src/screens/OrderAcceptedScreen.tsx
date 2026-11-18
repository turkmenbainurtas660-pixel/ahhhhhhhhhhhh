import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, hard } from '../constants/colors';
import { formatPrice } from '../utils/format';

export default function OrderAcceptedScreen({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  const total: number = route.params?.total ?? 0;

  const goShop = () => navigation.reset({ index: 0, routes: [{ name: 'Main' }] });

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.center}>
        <View style={styles.circle}>
          <Ionicons name="checkmark" size={64} color={colors.ink} />
        </View>
        <Text style={styles.title}>Тапсырыс қабылданды</Text>
        <Text style={styles.sub}>Курьер шамамен бір сағатта жеткізеді.</Text>
        <View style={styles.sumBox}>
          <Text style={styles.sumLabel}>Сомасы</Text>
          <Text style={styles.sum}>{formatPrice(total)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.btn} onPress={goShop} activeOpacity={0.9}>
        <Text style={styles.btnText}>Дүкенге оралу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.butter, paddingHorizontal: 24 },
  center: { flex: 1, justifyContent: 'center' },
  circle: { width: 120, height: 120, borderRadius: 60, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center', ...hard },
  title: { fontSize: 36, lineHeight: 42, letterSpacing: -1.2, marginTop: 32, color: colors.ink, fontFamily: font.bold },
  sub: { color: colors.ink, marginTop: 12, lineHeight: 22, fontFamily: font.reg },
  sumBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 28, paddingTop: 16, borderTopWidth: 1.5, borderTopColor: colors.ink },
  sumLabel: { color: colors.ink, fontFamily: font.reg },
  sum: { fontSize: 24, color: colors.ink, fontFamily: font.bold },
  btn: { backgroundColor: colors.ink, paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  btnText: { color: colors.butter, fontSize: 18, fontFamily: font.bold },
});
