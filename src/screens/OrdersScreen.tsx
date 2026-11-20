import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getOrders, Order } from '../utils/orders';

const NAVY = '#1B1F5E';

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useFocusEffect(
    useCallback(() => {
      if (user) getOrders(user.email).then(setOrders);
    }, [user])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ padding: 20, gap: 14 }}
        ListEmptyComponent={<Text style={styles.empty}>Әзірге тапсырыс жоқ</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.id}>Тапсырыс №{item.id}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
            <Text style={styles.date}>{item.date}</Text>
            {item.items.map((it, i) => (
              <Text key={i} style={styles.item}>
                {it.name} × {it.qty}
              </Text>
            ))}
            <Text style={styles.total}>Жалпы: {item.total} ₸</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 60, fontSize: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 2, borderColor: NAVY, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  id: { fontSize: 16, fontWeight: '800', color: NAVY },
  status: { fontSize: 13, fontWeight: '700', color: '#16A34A' },
  date: { color: '#6B7280', marginVertical: 6 },
  item: { color: NAVY, fontSize: 15, marginTop: 2 },
  total: { marginTop: 10, fontSize: 16, fontWeight: '800', color: NAVY },
});