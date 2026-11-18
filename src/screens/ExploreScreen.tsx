import { useState } from 'react';
import { View, Text, TextInput, FlatList, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../constants/colors';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ExploreScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Барлығы');

  const filtered = products.filter(
    (p) =>
      (category === 'Барлығы' || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Не іздейміз?</Text>

      <View style={styles.search}>
        <Ionicons name="search" size={20} color={colors.ink} />
        <TextInput placeholder="Өнім атауы" placeholderTextColor={colors.muted} style={styles.searchInput} value={query} onChangeText={setQuery} />
      </View>

      <View style={{ height: 62 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {categories.map((c) => {
            const on = category === c;
            return (
              <TouchableOpacity key={c} style={[styles.chip, on && styles.chipOn]} onPress={() => setCategory(c)}>
                <Text style={[styles.chipText, on && { color: colors.onAccent }]}>{c}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.</Text>}
        renderItem={({ item }) => (
          <ProductCard variant="grid" item={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20 },
  title: { fontSize: 30, letterSpacing: -1, marginBottom: 16, color: colors.ink, fontFamily: font.bold },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 14, height: 52, borderWidth: 1.5, borderColor: colors.ink },
  searchInput: { flex: 1, marginLeft: 10, color: colors.ink, fontFamily: font.reg },
  chips: { alignItems: 'center', paddingVertical: 14 },
  chip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1.5, borderColor: colors.ink, backgroundColor: colors.surface, marginRight: 8 },
  chipOn: { backgroundColor: colors.accent },
  chipText: { color: colors.ink, fontFamily: font.bold, fontSize: 13 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40, fontFamily: font.reg },
});
