import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, hard } from '../constants/colors';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function ProductDetailScreen({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === route.params.id);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, qty);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.ink} />
        </TouchableOpacity>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ padding: 24 }} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.unit}>{product.unit}</Text>
          </View>
          <Text style={styles.price}>{formatPrice(product.price * qty)}</Text>
        </View>

        <Text style={styles.sectionTitle}>Сипаттамасы</Text>
        <Text style={styles.desc}>{product.description}</Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>
        <View style={styles.qtyBox}>
          <TouchableOpacity onPress={() => setQty((q) => Math.max(1, q - 1))} hitSlop={8}>
            <Ionicons name="remove" size={22} color={colors.ink} />
          </TouchableOpacity>
          <Text style={styles.qty}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty((q) => q + 1)} hitSlop={8}>
            <Ionicons name="add" size={22} color={colors.ink} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleAdd} activeOpacity={0.9}>
          <Text style={styles.btnText}>Себетке қосу</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.butter },
  hero: { alignItems: 'center', paddingBottom: 30 },
  back: { position: 'absolute', left: 20, top: 56, width: 42, height: 42, borderRadius: 10, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  emoji: { fontSize: 140, marginTop: 20 },
  sheet: { flex: 1, backgroundColor: colors.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1.5, borderBottomWidth: 0, borderColor: colors.ink },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start' },
  name: { fontSize: 28, letterSpacing: -0.8, color: colors.ink, fontFamily: font.bold },
  unit: { color: colors.muted, marginTop: 4, fontFamily: font.reg },
  price: { fontSize: 24, color: colors.accent, fontFamily: font.bold },
  sectionTitle: { fontSize: 16, marginTop: 26, color: colors.ink, fontFamily: font.bold },
  desc: { color: colors.muted, marginTop: 8, lineHeight: 23, fontFamily: font.reg },
  footer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 14, backgroundColor: colors.bg, borderTopWidth: 1.5, borderTopColor: colors.ink },
  qtyBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: colors.ink, borderRadius: 12, paddingHorizontal: 14, height: 56, backgroundColor: colors.surface },
  qty: { marginHorizontal: 16, fontSize: 18, color: colors.ink, fontFamily: font.bold },
  btn: { flex: 1, marginLeft: 12, height: 56, backgroundColor: colors.accent, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.ink, ...hard },
  btnText: { color: colors.onAccent, fontSize: 18, fontFamily: font.bold },
});
