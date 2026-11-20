import AsyncStorage from '@react-native-async-storage/async-storage';

export type OrderItem = { name: string; qty: number; price: number };
export type Order = {
  id: string;
  date: string;
  total: number;
  status: string;
  items: OrderItem[];
};

const key = (email: string) => `orders:${email}`;

export async function getOrders(email: string): Promise<Order[]> {
  const raw = await AsyncStorage.getItem(key(email));
  return raw ? JSON.parse(raw) : [];
}

export async function addOrder(
  email: string,
  order: Omit<Order, 'id' | 'date' | 'status'>
) {
  const list = await getOrders(email);
  const newOrder: Order = {
    ...order,
    id: String(Date.now()).slice(-6),
    date: new Date().toLocaleString('kk-KZ'),
    status: 'Қабылданды',
  };
  await AsyncStorage.setItem(key(email), JSON.stringify([newOrder, ...list]));
}