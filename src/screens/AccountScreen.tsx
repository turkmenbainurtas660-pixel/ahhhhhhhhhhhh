import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../constants/colors';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';

const menu: { icon: keyof typeof Ionicons.glyphMap; label: string }[] = [
  { icon: 'receipt-outline', label: 'Тапсырыстар' },
  { icon: 'location-outline', label: 'Жеткізу мекенжайы' },
  { icon: 'card-outline', label: 'Төлем тәсілі' },
  { icon: 'notifications-outline', label: 'Хабарландырулар' },
  { icon: 'help-circle-outline', label: 'Көмек' },
];

export default function AccountScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { clearCart } = useCart();
  const { ids } = useFavourites();

  const logout = () => {
    clearCart();
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'SignIn' }] });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.head}>
        <View style={styles.avatar}><Text style={styles.avatarText}>Б</Text></View>
        <Text style={styles.name}>Бекзат</Text>
        <Text style={styles.email}>bekzat@email.com</Text>
        <View style={styles.stat}>
          <Ionicons name="heart" size={14} color={colors.accent} />
          <Text style={styles.statText}>Таңдаулы: {ids.length}</Text>
        </View>
      </View>

      <View style={styles.list}>
        {menu.map((m, i) => (
          <TouchableOpacity key={m.label} style={[styles.item, i < menu.length - 1 && styles.divider]}>
            <Ionicons name={m.icon} size={22} color={colors.ink} />
            <Text style={styles.itemText}>{m.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Ionicons name="log-out-outline" size={22} color={colors.accent} />
        <Text style={styles.logoutText}>Шығу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20 },
  head: { backgroundColor: colors.butter, borderWidth: 1.5, borderColor: colors.ink, borderRadius: 16, padding: 22, marginTop: 6 },
  avatar: { width: 64, height: 64, borderRadius: 14, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  avatarText: { color: colors.butter, fontSize: 28, fontFamily: font.bold },
  name: { fontSize: 28, letterSpacing: -0.8, color: colors.ink, fontFamily: font.bold },
  email: { color: colors.ink, marginTop: 2, fontFamily: font.reg },
  stat: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 14, backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  statText: { marginLeft: 6, color: colors.ink, fontSize: 12, fontFamily: font.bold },
  list: { marginTop: 20, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.ink, borderRadius: 14 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.line },
  itemText: { flex: 1, marginLeft: 14, fontSize: 15, color: colors.ink, fontFamily: font.bold },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, marginTop: 18 },
  logoutText: { marginLeft: 8, fontSize: 16, color: colors.accent, fontFamily: font.bold },
});
