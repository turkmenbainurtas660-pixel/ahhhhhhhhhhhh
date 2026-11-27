import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../constants/colors';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';
import { formatPrice } from '../utils/format';

type Props = {
  item: any;
  onPress: () => void;
  variant?: 'row' | 'grid';
};

export default function ProductCard({ item, onPress, variant = 'row' }: Props) {
  const { addToCart } = useCart();
  const { isFav, toggle } = useFavourites();

  if (!item) return null;

  const liked = isFav(item.id);

  if (variant === 'grid') {
    return (
      <TouchableOpacity style={styles.grid} onPress={onPress} activeOpacity={0.85}>
        <View style={styles.gridTile}>
          <Text style={{ fontSize: 56 }}>{item.emoji}</Text>
          <TouchableOpacity style={styles.heart} onPress={() => toggle(item.id)} hitSlop={8}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={18}
              color={colors.accent}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.unit}>{item.unit}</Text>
        <View style={styles.gridBottom}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <TouchableOpacity style={styles.add} onPress={() => addToCart(item)}>
            <Ionicons name="add" size={20} color={colors.onAccent} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.rowTile}>
        <Text style={{ fontSize: 40 }}>{item.emoji}</Text>
      </View>
      <View style={{ flex: 1, marginHorizontal: 14 }}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.unit}>{item.unit}</Text>
        <Text style={[styles.price, { marginTop: 6 }]}>{formatPrice(item.price)}</Text>
      </View>
      <TouchableOpacity onPress={() => toggle(item.id)} hitSlop={8} style={{ marginRight: 12 }}>
        <Ionicons
          name={liked ? 'heart' : 'heart-outline'}
          size={22}
          color={colors.accent}
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.add} onPress={() => addToCart(item)}>
        <Ionicons name="add" size={22} color={colors.onAccent} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.ink,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  rowTile: {
    width: 76,
    height: 76,
    borderRadius: 8,
    backgroundColor: colors.butter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    width: '48%',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.ink,
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
  },
  gridTile: {
    height: 110,
    borderRadius: 8,
    backgroundColor: colors.butter,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  heart: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  name: {
    fontSize: 15,
    color: colors.ink,
    fontFamily: font.bold,
  },
  unit: {
    fontSize: 12,
    color: colors.muted,
    fontFamily: font.reg,
    marginTop: 2,
  },
  price: {
    fontSize: 16,
    color: colors.ink,
    fontFamily: font.bold,
  },
  add: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});