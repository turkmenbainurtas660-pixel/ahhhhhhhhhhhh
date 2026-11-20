import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext'; // hook атауын өзіңдікіне сай өзгертіңіз
import { useAuth } from '../context/AuthContext';
import { addOrder } from '../utils/orders';

const NAVY = '#1B1F5E';

export default function CartScreen({ navigation }: any) {
  // Барлық hook тек осы функцияның ішінде тұруы керек
  const { user } = useAuth();
  const cart: any = useCart();

  const items: any[] = cart.items ?? cart.cart ?? cart.cartItems ?? [];
  const clearCart: () => void = cart.clearCart ?? cart.clear ?? (() => {});
  const removeFromCart: (id: any) => void =
    cart.removeFromCart ?? cart.removeItem ?? cart.remove ?? (() => {});

  const getQty = (p: any) => Number(p.quantity ?? p.qty ?? 1);
  const getName = (p: any) => String(p.name ?? p.title ?? 'Тауар');
  const getPrice = (p: any) => Number(p.price ?? 0);

  const totalPrice = items.reduce((sum, p) => sum + getPrice(p) * getQty(p), 0);

  const placeOrder = async () => {
    if (items.length === 0) {
      Alert.alert('Себет бос', 'Алдымен тауар қосыңыз');
      return;
    }
    if (!user) return;

    await addOrder(user.email, {
      total: totalPrice,
      items: items.map((p) => ({ name: getName(p), qty: getQty(p), price: getPrice(p) })),
    });

    clearCart();
    navigation.navigate('OrderAccepted', { total: totalPrice });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Себет</Text>

      <FlatList
        data={items}
        keyExtractor={(p, i) => String(p.id ?? i)}
        contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
        ListEmptyComponent={<Text style={styles.empty}>Себет бос</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{getName(item)}</Text>
              <Text style={styles.sub}>
                {getPrice(item)} ₸ × {getQty(item)}
              </Text>
            </View>
            <Text style={styles.price}>{getPrice(item) * getQty(item)} ₸</Text>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Ionicons name="trash-outline" size={22} color="#E5334B" />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Сомасы</Text>
          <Text style={styles.totalValue}>{totalPrice} ₸</Text>
        </View>
        <TouchableOpacity
          style={[styles.btn, items.length === 0 && { opacity: 0.5 }]}
          onPress={placeOrder}
          disabled={items.length === 0}
        >
          <Text style={styles.btnText}>Тапсырыс беру</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB', padding: 20, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: '800', color: NAVY, marginBottom: 16 },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 60, fontSize: 16 },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff',
    borderRadius: 16, borderWidth: 2, borderColor: NAVY, padding: 16,
  },
  name: { fontSize: 16, fontWeight: '800', color: NAVY },
  sub: { color: '#6B7280', marginTop: 4 },
  price: { fontSize: 16, fontWeight: '800', color: NAVY },
  footer: { paddingTop: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  totalLabel: { fontSize: 18, color: NAVY },
  totalValue: { fontSize: 28, fontWeight: '800', color: NAVY },
  btn: { backgroundColor: NAVY, borderRadius: 18, paddingVertical: 20, alignItems: 'center' },
  btnText: { color: '#FFE082', fontSize: 18, fontWeight: '700' },
});