import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, font, hard } from '../constants/colors';
import { products } from '../data/products';
import { useFavourites } from '../context/FavouritesContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function FavouriteScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { ids } = useFavourites();
  const { addToCart } = useCart();
  const favProducts = products.filter((p) => ids.includes(p.id));

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Таңдаулылар</Text>

      {favProducts.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Text style={{ fontSize: 44 }}>❤️</Text></View>
          <Text style={styles.emptyText}>Әзірге ештеңе жоқ</Text>
          <Text style={styles.emptyHint}>Өнімдегі жүрекшені басып, осында сақтаңыз</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={favProducts}
            keyExtractor={(i) => i.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ProductCard item={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
            )}
          />
          <TouchableOpacity style={[styles.btn, { marginBottom: insets.bottom > 0 ? 8 : 16 }]} onPress={() => favProducts.forEach((p) => addToCart(p))} activeOpacity={0.9}>
            <Text style={styles.btnText}>Барлығын себетке қосу</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20 },
  title: { fontSize: 30, letterSpacing: -1, marginBottom: 18, color: colors.ink, fontFamily: font.bold },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  emptyIcon: { width: 96, height: 96, borderRadius: 20, backgroundColor: colors.butter, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 18, color: colors.ink, marginTop: 16, fontFamily: font.bold },
  emptyHint: { color: colors.muted, marginTop: 6, fontFamily: font.reg },
  btn: { backgroundColor: colors.accent, paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 8, borderWidth: 1.5, borderColor: colors.ink, ...hard },
  btnText: { color: colors.onAccent, fontSize: 16, fontFamily: font.bold },
});
