import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../constants/colors';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();

  const header = (
    <View>
      <View style={styles.top}>
        <View>
          <Text style={styles.hello}>Сәлем, Қолданушы</Text>
          <View style={styles.loc}>
            <Ionicons name="location" size={14} color={colors.accent} />
            <Text style={styles.locText}>Алматы, Қазақстан</Text>
          </View>
        </View>
        <View style={styles.badge}><Text style={{ fontSize: 22 }}>🍎</Text></View>
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={20} color={colors.ink} />
        <TextInput placeholder="Дүкеннен іздеу" placeholderTextColor={colors.muted} style={styles.searchInput} />
      </View>

      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerBig}>-20%</Text>
          <Text style={styles.bannerSmall}>Алғашқы тапсырысқа, көкөніс пен жемістерге</Text>
        </View>
        <Text style={{ fontSize: 70 }}>🥬</Text>
      </View>

      <Text style={styles.section}>Бүгінгі таңдау</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <FlatList
        data={products}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <ProductCard item={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  hello: { fontSize: 26, letterSpacing: -0.8, color: colors.ink, fontFamily: font.bold },
  loc: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locText: { marginLeft: 4, color: colors.muted, fontFamily: font.reg, fontSize: 13 },
  badge: { width: 46, height: 46, borderRadius: 12, backgroundColor: colors.butter, borderWidth: 1.5, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 14, height: 52, borderWidth: 1.5, borderColor: colors.ink },
  searchInput: { flex: 1, marginLeft: 10, color: colors.ink, fontFamily: font.reg },
  banner: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.ink, borderRadius: 16, padding: 20, marginTop: 18 },
  bannerBig: { fontSize: 44, letterSpacing: -2, color: colors.butter, fontFamily: font.bold },
  bannerSmall: { color: colors.sky, fontSize: 13, lineHeight: 19, fontFamily: font.reg },
  section: { fontSize: 20, marginTop: 26, marginBottom: 14, color: colors.ink, fontFamily: font.bold },
});
