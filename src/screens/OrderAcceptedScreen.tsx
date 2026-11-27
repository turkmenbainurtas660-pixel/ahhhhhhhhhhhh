import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const NAVY = '#1B1F5E';
const YELLOW = '#FFE082';

type PaymentMethod = 'kaspi' | 'card' | 'cash';

export default function OrderAcceptedScreen({ route, navigation }: any) {
  const total = route?.params?.total ?? 0;
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('kaspi');

  // Kaspi деректері
  const [phoneNumber, setPhoneNumber] = useState('');

  // Банк картасы деректері
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [isPaid, setIsPaid] = useState(false);

  const handleSelectMethod = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setIsPaid(false);
  };

  const formatCardNumber = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const handlePay = () => {
    if (paymentMethod === 'kaspi') {
      const digitsOnly = phoneNumber.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        Alert.alert(
          'Нөмірді енгізіңіз',
          'Kaspi төлемі үшін телефон нөмірін жазыңыз (мысалы, +7 777 123 45 67).'
        );
        return;
      }
      setIsPaid(true);
      Alert.alert('Kaspi төлемі расталды', `${phoneNumber} нөміріне • ${total} ₸`);
      return;
    }

    if (paymentMethod === 'card') {
      const cardDigits = cardNumber.replace(/\D/g, '');
      const expiryDigits = expiry.replace(/\D/g, '');
      const cvvDigits = cvv.replace(/\D/g, '');

      if (cardDigits.length < 16) {
        Alert.alert('Карта нөмірі қате', '16 таңбалы банк картасының нөмірін енгізіңіз.');
        return;
      }
      if (expiryDigits.length < 4) {
        Alert.alert('Мерзімі қате', 'Картаның жарамдылық мерзімін (АА/ЖЖ) енгізіңіз.');
        return;
      }
      if (cvvDigits.length < 3) {
        Alert.alert('CVV қате', 'Картаның артқы жағындағы 3 таңбалы CVV кодын жазыңыз.');
        return;
      }

      setIsPaid(true);
      Alert.alert('Картамен төлем сәтті өтті!', `•••• ${cardDigits.slice(-4)} • ${total} ₸`);
      return;
    }

    setIsPaid(true);
    Alert.alert('Расталды', 'Төлем курьерге қолма-қол жасалады.');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View>
          {/* Жоғарғы құсбелгі белгішесі */}
          <View style={styles.circle}>
            <Ionicons name="checkmark" size={54} color={NAVY} />
          </View>

          <Text style={styles.title}>Тапсырыс{'\n'}қабылданды</Text>
          <Text style={styles.subtitle}>Курьер шамамен бір сағатта жеткізеді.</Text>

          <View style={styles.divider} />

          {/* Сомасы */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Сомасы</Text>
            <Text style={styles.totalValue}>{total} ₸</Text>
          </View>

          {/* Төлем бөлімі */}
          <Text style={styles.sectionTitle}>Төлем әдісі</Text>

          {/* 1. Kaspi QR / Аударым */}
          <TouchableOpacity
            style={[styles.payOption, paymentMethod === 'kaspi' && styles.payOptionActive]}
            onPress={() => handleSelectMethod('kaspi')}
            activeOpacity={0.85}
          >
            <Ionicons
              name={paymentMethod === 'kaspi' ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={NAVY}
            />
            <Text style={styles.payText}>Kaspi QR / Аударым</Text>
          </TouchableOpacity>

          {paymentMethod === 'kaspi' && (
            <View style={styles.detailBox}>
              <View style={styles.qrCard}>
                <Ionicons name="qr-code-outline" size={64} color={NAVY} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.qrTitle}>Kaspi QR арқылы төлем</Text>
                  <Text style={styles.qrSub}>
                    Kaspi.kz қосымшасынан QR сканерлеңіз немесе нөміріңізді жазыңыз:
                  </Text>
                </View>
              </View>

              <Text style={styles.inputLabel}>Телефон нөмірі</Text>
              <TextInput
                style={styles.input}
                placeholder="+7 (7XX) XXX-XX-XX"
                placeholderTextColor="#6B7280"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={(text) => {
                  setPhoneNumber(text);
                  if (isPaid) setIsPaid(false);
                }}
              />
            </View>
          )}

          {/* 2. Банк картасы */}
          <TouchableOpacity
            style={[styles.payOption, paymentMethod === 'card' && styles.payOptionActive]}
            onPress={() => handleSelectMethod('card')}
            activeOpacity={0.85}
          >
            <Ionicons
              name={paymentMethod === 'card' ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={NAVY}
            />
            <Text style={styles.payText}>Банк картасы</Text>
          </TouchableOpacity>

          {paymentMethod === 'card' && (
            <View style={styles.detailBox}>
              <Text style={styles.inputLabel}>Карта нөмірі</Text>
              <TextInput
                style={styles.input}
                placeholder="0000 0000 0000 0000"
                placeholderTextColor="#6B7280"
                keyboardType="number-pad"
                maxLength={19}
                value={cardNumber}
                onChangeText={(text) => {
                  setCardNumber(formatCardNumber(text));
                  if (isPaid) setIsPaid(false);
                }}
              />

              <View style={styles.rowInputs}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Жарамдылық (АА/ЖЖ)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="ММ/ЖЖ"
                    placeholderTextColor="#6B7280"
                    keyboardType="number-pad"
                    maxLength={5}
                    value={expiry}
                    onChangeText={(text) => {
                      setExpiry(formatExpiry(text));
                      if (isPaid) setIsPaid(false);
                    }}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>CVV</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="123"
                    placeholderTextColor="#6B7280"
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                    value={cvv}
                    onChangeText={(text) => {
                      setCvv(text.replace(/\D/g, '').slice(0, 4));
                      if (isPaid) setIsPaid(false);
                    }}
                  />
                </View>
              </View>
            </View>
          )}

          {/* 3. Курьерге қолма-қол */}
          <TouchableOpacity
            style={[styles.payOption, paymentMethod === 'cash' && styles.payOptionActive]}
            onPress={() => handleSelectMethod('cash')}
            activeOpacity={0.85}
          >
            <Ionicons
              name={paymentMethod === 'cash' ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={NAVY}
            />
            <Text style={styles.payText}>Курьерге қолма-қол</Text>
          </TouchableOpacity>

          {!isPaid ? (
            <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
              <Text style={styles.payBtnText}>
                {paymentMethod === 'cash' ? 'Растау' : `Төлеу • ${total} ₸`}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.paidBadge}>
              <Ionicons name="checkmark-circle" size={20} color="#15803D" />
              <Text style={styles.paidText}>Төлем сәтті жасалды</Text>
            </View>
          )}
        </View>

        {/* Төменгі батырма */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.backBtnText}>Дүкенге оралу</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: YELLOW,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 52,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  circle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: NAVY,
    lineHeight: 42,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: NAVY,
    marginBottom: 18,
  },
  divider: {
    height: 2,
    backgroundColor: NAVY,
    marginBottom: 14,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    color: NAVY,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: '800',
    color: NAVY,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: NAVY,
    marginBottom: 10,
  },
  payOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  payOptionActive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
  },
  payText: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
  },
  detailBox: {
    backgroundColor: '#FFFDF5',
    borderWidth: 2,
    borderColor: NAVY,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  qrCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  qrTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: NAVY,
  },
  qrSub: {
    fontSize: 12,
    color: NAVY,
    marginTop: 2,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: NAVY,
    marginBottom: 8,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  payBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: NAVY,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 14,
  },
  payBtnText: {
    color: NAVY,
    fontSize: 16,
    fontWeight: '800',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#DCFCE7',
    borderWidth: 1.5,
    borderColor: '#15803D',
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 6,
    marginBottom: 14,
  },
  paidText: {
    color: '#15803D',
    fontWeight: '800',
    fontSize: 15,
  },
  backBtn: {
    backgroundColor: NAVY,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
  },
  backBtnText: {
    color: YELLOW,
    fontSize: 18,
    fontWeight: '700',
  },
});