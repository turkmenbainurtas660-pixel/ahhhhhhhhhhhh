import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUserStorage } from '../utils/useUserStorage';

const NAVY = '#1B1F5E';

type Pay = {
  method: 'cash' | 'card' | 'kaspi';
  last4: string;
  kaspiPhone: string;
  kaspiLast4: string;
};

const DEFAULT: Pay = { method: 'cash', last4: '', kaspiPhone: '', kaspiLast4: '' };

const OPTIONS = [
  { key: 'cash', label: 'Қолма-қол ақша', icon: 'cash-outline' },
  { key: 'card', label: 'Банк картасы', icon: 'card-outline' },
  { key: 'kaspi', label: 'Kaspi', icon: 'phone-portrait-outline' },
] as const;

const digits = (t: string) => t.replace(/\D/g, '');

export default function PaymentScreen() {
  const { value, save } = useUserStorage<Pay>('payment', DEFAULT);

  // Ескі сақталған деректерде жаңа өрістер болмауы мүмкін
  const data: Pay = { ...DEFAULT, ...value };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20, gap: 12 }}
        keyboardShouldPersistTaps="handled"
      >
        {OPTIONS.map((o) => {
          const active = data.method === o.key;
          return (
            <TouchableOpacity
              key={o.key}
              style={[styles.card, active && styles.cardActive]}
              onPress={() => save({ ...data, method: o.key })}
            >
              <Ionicons name={o.icon} size={26} color={NAVY} />
              <Text style={styles.label}>{o.label}</Text>
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={24}
                color={NAVY}
              />
            </TouchableOpacity>
          );
        })}

        {/* Банк картасы */}
        {data.method === 'card' && (
          <View style={styles.form}>
            <Text style={styles.hint}>Картаның соңғы 4 саны</Text>
            <TextInput
              style={styles.input}
              placeholder="1234"
              keyboardType="number-pad"
              maxLength={4}
              value={data.last4}
              onChangeText={(t) => save({ ...data, last4: digits(t) })}
            />
          </View>
        )}

        {/* Kaspi */}
        {data.method === 'kaspi' && (
          <View style={styles.form}>
            <Text style={styles.hint}>Kaspi-ге тіркелген телефон нөмірі</Text>
            <View style={styles.phoneRow}>
              <Text style={styles.prefix}>+7</Text>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="700 000 00 00"
                keyboardType="number-pad"
                maxLength={10}
                value={data.kaspiPhone}
                onChangeText={(t) => save({ ...data, kaspiPhone: digits(t) })}
              />
            </View>

            <Text style={[styles.hint, { marginTop: 14 }]}>
              Kaspi картасының соңғы 4 саны
            </Text>
            <TextInput
              style={styles.input}
              placeholder="1234"
              keyboardType="number-pad"
              maxLength={4}
              value={data.kaspiLast4}
              onChangeText={(t) => save({ ...data, kaspiLast4: digits(t) })}
            />

            <Text style={styles.note}>
              Қауіпсіздік үшін толық карта нөмірі мен CVV сақталмайды.
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#DDE2F0',
    padding: 18,
  },
  cardActive: { borderColor: NAVY, borderWidth: 2 },
  label: { flex: 1, fontSize: 17, fontWeight: '700', color: NAVY },
  form: { marginTop: 8 },
  hint: { color: '#6B7280', marginBottom: 8, fontSize: 14 },
  note: { color: '#6B7280', fontSize: 12, marginTop: 12 },
  phoneRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  prefix: { fontSize: 18, fontWeight: '700', color: NAVY },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: NAVY,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    letterSpacing: 2,
  },
});