import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUserStorage } from '../utils/useUserStorage';

const NAVY = '#1B1F5E';
type Address = { id: string; text: string };
type Data = { list: Address[]; selected: string | null };

export default function AddressScreen() {
  const { value, save } = useUserStorage<Data>('addresses', { list: [], selected: null });
  const [text, setText] = useState('');

  const add = () => {
    if (!text.trim()) {
      Alert.alert('Қате', 'Мекенжайды жазыңыз');
      return;
    }
    const a = { id: String(Date.now()), text: text.trim() };
    save({ list: [...value.list, a], selected: value.selected ?? a.id });
    setText('');
  };

  const remove = (id: string) => {
    const list = value.list.filter((a) => a.id !== id);
    save({ list, selected: value.selected === id ? list[0]?.id ?? null : value.selected });
  };

  return (
    <View style={styles.container}>
      <View style={styles.addBox}>
        <TextInput
          style={styles.input}
          placeholder="Қала, көше, үй, пәтер"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addBtn} onPress={add}>
          <Ionicons name="add" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={value.list}
        keyExtractor={(a) => a.id}
        contentContainerStyle={{ gap: 12, paddingTop: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>Мекенжай қосылмаған</Text>}
        renderItem={({ item }) => {
          const active = value.selected === item.id;
          return (
            <TouchableOpacity
              style={[styles.card, active && styles.cardActive]}
              onPress={() => save({ ...value, selected: item.id })}
            >
              <Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={24} color={NAVY} />
              <Text style={styles.addr}>{item.text}</Text>
              <TouchableOpacity onPress={() => remove(item.id)}>
                <Ionicons name="trash-outline" size={22} color="#E5334B" />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB', padding: 20 },
  addBox: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1.5, borderColor: NAVY,
    paddingHorizontal: 14, fontSize: 16, height: 50,
  },
  addBtn: { width: 50, height: 50, borderRadius: 12, backgroundColor: '#E5334B', alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 50, fontSize: 16 },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff',
    borderRadius: 14, borderWidth: 1.5, borderColor: '#DDE2F0', padding: 16,
  },
  cardActive: { borderColor: NAVY, borderWidth: 2 },
  addr: { flex: 1, fontSize: 16, color: NAVY, fontWeight: '600' },
});