import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useFavourites } from '../context/FavouritesContext'; // hook атауын өзіңдікіне сай өзгертіңіз

const NAVY = '#1B1F5E';

const MENU = [
  { icon: 'receipt-outline', label: 'Тапсырыстар', route: 'Orders' },
  { icon: 'location-outline', label: 'Жеткізу мекенжайы', route: 'Address' },
  { icon: 'card-outline', label: 'Төлем тәсілі', route: 'Payment' },
  { icon: 'notifications-outline', label: 'Хабарландырулар', route: 'Notifications' },
  { icon: 'help-circle-outline', label: 'Көмек', route: 'Help' },
];

export default function AccountScreen({ navigation }: any) {
  const { user, signOut } = useAuth();
  const { favourites } = useFavourites();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.[0]?.toUpperCase() ?? '?'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name} numberOfLines={1}>{user?.name}</Text>
            <Text style={styles.email} numberOfLines={1}>{user?.email}</Text>
            <View style={styles.badge}>
              <Ionicons name="heart" size={14} color="#E5334B" />
              <Text style={styles.badgeText}>Таңдаулы: {favourites?.length ?? 0}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.menu}>
        {MENU.map((item, i) => (
          <TouchableOpacity
            key={item.route}
            style={[styles.menuItem, i < MENU.length - 1 && styles.menuBorder]}
            onPress={() => navigation.navigate(item.route)}
          >
            <Ionicons name={item.icon as any} size={26} color={NAVY} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={22} color="#6B7280" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logout} onPress={signOut}>
        <Ionicons name="log-out-outline" size={26} color="#E5334B" />
        <Text style={styles.logoutText}>Шығу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FB', padding: 20, paddingTop: 50 },
  header: {
    backgroundColor: '#FFE082', borderRadius: 24, borderWidth: 2, borderColor: NAVY,
    padding: 20, marginBottom: 20, minHeight: 110, justifyContent: 'center',
  },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: NAVY,
  },
  avatarText: { fontSize: 26, fontWeight: '800', color: NAVY },
  name: { fontSize: 18, fontWeight: '800', color: NAVY },
  email: { fontSize: 14, color: NAVY, marginTop: 2 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff',
    alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, marginTop: 8,
  },
  badgeText: { fontSize: 13, fontWeight: '700', color: NAVY },
  menu: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: NAVY },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 20, paddingHorizontal: 18 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: '#DDE2F0' },
  menuLabel: { flex: 1, fontSize: 18, fontWeight: '700', color: NAVY },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 36 },
  logoutText: { fontSize: 20, fontWeight: '800', color: '#E5334B' },
});