import { View, Text } from 'react-native';
import { colors, font } from '../constants/colors';

export default function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
      <Text style={{ fontSize: 22, color: colors.ink, fontFamily: font.bold }}>
        {route.params?.title ?? route.name}
      </Text>
    </View>
  );
}
