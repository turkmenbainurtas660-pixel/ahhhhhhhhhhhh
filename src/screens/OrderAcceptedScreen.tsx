import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const NAVY = '#1B1F5E';
const YELLOW = '#FFE082';

// TabNavigator.tsx ішіндегі "Дүкен" табының аты (Tab.Screen name="...")
const HOME_TAB = 'Home';

export default function OrderAcceptedScreen({ navigation, route }: any) {
  const total = route?.params?.total ?? 890;

  const goToShop = () => {
    navigation.navigate('MainTabs', { screen: HOME_TAB });
  };

  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Ionicons name="checkmark" size={110} color={NAVY} />
      </View>

      <Text style={styles.title}>Тапсырыс{'\n'}қабылданды</Text>
      <Text style={styles.subtitle}>Курьер шамамен бір сағатта жеткізеді.</Text>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Сомасы</Text>
        <Text style={styles.totalValue}>{total} ₸</Text>
      </View>

      <View style={{ flex: 1 }} />

      <TouchableOpacity style={styles.btn} onPress={goToShop}>
        <Text style={styles.btnText}>Дүкенге оралу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: YELLOW, paddingHorizontal: 24, paddingTop: 120, paddingBottom: 40 },
  circle: {
    width: 150, height: 150, borderRadius: 75, backgroundColor: '#fff',
    borderWidth: 2, borderColor: NAVY, alignItems: 'center', justifyContent: 'center', marginBottom: 40,
  },
  title: { fontSize: 42, color: NAVY, lineHeight: 50 },
  subtitle: { fontSize: 16, color: NAVY, marginTop: 14 },
  divider: { height: 2, backgroundColor: NAVY, marginTop: 36, marginBottom: 24 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 18, color: NAVY },
  totalValue: { fontSize: 32, color: NAVY },
  btn: { backgroundColor: NAVY, borderRadius: 18, paddingVertical: 22, alignItems: 'center' },
  btnText: { color: YELLOW, fontSize: 20 },
});