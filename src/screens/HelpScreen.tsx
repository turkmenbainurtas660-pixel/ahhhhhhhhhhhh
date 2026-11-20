import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const NAVY = '#1B1F5E';

// 8 778 801 9687 → ел кодымен: 7 778 801 9687
const PHONE = '77788019687';
const PHONE_VIEW = '8 778 801 96 87';

const FAQ = [
  { q: 'Тапсырысты қалай беремін?', a: 'Тауарды себетке қосып, «Себет» бөлімінен тапсырысты растаңыз.' },
  { q: 'Жеткізу қанша уақыт алады?', a: 'Курьер шамамен бір сағатта жеткізеді.' },
  { q: 'Мекенжайды қалай өзгертемін?', a: 'Профиль → Жеткізу мекенжайы бөлімінде жаңасын қосыңыз немесе таңдаңыз.' },
  { q: 'Төлем тәсілін қалай таңдаймын?', a: 'Профиль → Төлем тәсілі бөлімінде қолайлысын таңдаңыз.' },
];

export default function HelpScreen() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, gap: 12 }}>
      {FAQ.map((f, i) => (
        <TouchableOpacity key={i} style={styles.card} onPress={() => setOpen(open === i ? null : i)}>
          <View style={styles.row}>
            <Text style={styles.q}>{f.q}</Text>
            <Ionicons name={open === i ? 'chevron-up' : 'chevron-down'} size={20} color={NAVY} />
          </View>
          {open === i && <Text style={styles.a}>{f.a}</Text>}
        </TouchableOpacity>
      ))}

      <Text style={styles.section}>Бізбен байланысу</Text>
      <Text style={styles.phone}>{PHONE_VIEW}</Text>

      <TouchableOpacity style={styles.btn} onPress={() => Linking.openURL(`tel:+${PHONE}`)}>
        <Ionicons name="call-outline" size={22} color="#fff" />
        <Text style={styles.btnText}>Қоңырау шалу</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: '#16A34A' }]}
        onPress={() => Linking.openURL(`https://wa.me/${PHONE}`)}
      >
        <Ionicons name="logo-whatsapp" size={22} color="#fff" />
        <Text style={styles.btnText}>WhatsApp-қа жазу</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB' },
  card: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1.5, borderColor: NAVY, padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  q: { flex: 1, fontSize: 16, fontWeight: '700', color: NAVY },
  a: { marginTop: 10, color: '#374151', fontSize: 15, lineHeight: 22 },
  section: { fontSize: 18, fontWeight: '800', color: NAVY, marginTop: 14 },
  phone: { fontSize: 20, fontWeight: '800', color: NAVY, marginBottom: 2 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: NAVY, borderRadius: 12, paddingVertical: 15 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});