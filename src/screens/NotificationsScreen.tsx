import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useUserStorage } from '../utils/useUserStorage';

const NAVY = '#1B1F5E';
type Settings = { orders: boolean; promo: boolean; news: boolean };

const ROWS = [
  { key: 'orders', title: 'Тапсырыс мәртебесі', sub: 'Тапсырыс жолда, жеткізілді' },
  { key: 'promo', title: 'Акциялар мен жеңілдіктер', sub: 'Арнайы ұсыныстар' },
  { key: 'news', title: 'Жаңалықтар', sub: 'Жаңа тауарлар мен жаңартулар' },
] as const;

export default function NotificationsScreen() {
  const { value, save } = useUserStorage<Settings>('notif', { orders: true, promo: false, news: false });

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        {ROWS.map((r, i) => (
          <View key={r.key} style={[styles.row, i < ROWS.length - 1 && styles.border]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{r.title}</Text>
              <Text style={styles.sub}>{r.sub}</Text>
            </View>
            <Switch
              value={value[r.key]}
              onValueChange={(v) => save({ ...value, [r.key]: v })}
              trackColor={{ true: '#E5334B', false: '#CBD2E6' }}
              thumbColor="#fff"
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB', padding: 20 },
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: NAVY },
  row: { flexDirection: 'row', alignItems: 'center', padding: 18, gap: 12 },
  border: { borderBottomWidth: 1, borderBottomColor: '#DDE2F0' },
  title: { fontSize: 17, fontWeight: '700', color: NAVY },
  sub: { fontSize: 13, color: '#6B7280', marginTop: 2 },
});