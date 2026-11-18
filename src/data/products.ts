export type Product = {
  id: string; name: string; unit: string; price: number;
  emoji: string; category: string; description: string;
};

export const categories = ['Барлығы', 'Жемістер', 'Көкөністер', 'Сүт өнімдері', 'Нан'];

export const products: Product[] = [
  { id: '1', name: 'Алма', unit: '1 кг', price: 890, emoji: '🍎', category: 'Жемістер', description: 'Алматының тәтті апорт алмасы. Шырынды, хош иісті, күнделікті тұтынуға да, пирогқа да жарайды.' },
  { id: '2', name: 'Банан', unit: '1 кг', price: 1190, emoji: '🍌', category: 'Жемістер', description: 'Піскен, тәтті бананның жаңа партиясы. Таңғы асқа және смузиге таптырмас.' },
  { id: '3', name: 'Лимон', unit: '500 г', price: 750, emoji: '🍋', category: 'Жемістер', description: 'Қышқыл, хош иісті лимон. Шайға, тағамға және сусынға қосуға ыңғайлы.' },
  { id: '4', name: 'Сәбіз', unit: '1 кг', price: 350, emoji: '🥕', category: 'Көкөністер', description: 'Жергілікті шаруашылықтың тәтті сәбізі. Палауға, салатқа және шырынға.' },
  { id: '5', name: 'Қызанақ', unit: '1 кг', price: 1290, emoji: '🍅', category: 'Көкөністер', description: 'Қызыл, етті қызанақ. Салатқа және тұздыққа өте жақсы.' },
  { id: '6', name: 'Брокколи', unit: '400 г', price: 990, emoji: '🥦', category: 'Көкөністер', description: 'Жаңа кесілген брокколи. Буға пісіруге немесе қуыруға жарайды.' },
  { id: '7', name: 'Сүт', unit: '1 л', price: 520, emoji: '🥛', category: 'Сүт өнімдері', description: 'Пастеризацияланған сүт, майлылығы 2.5%.' },
  { id: '8', name: 'Ірімшік', unit: '300 г', price: 2190, emoji: '🧀', category: 'Сүт өнімдері', description: 'Жұмсақ дәмді қатты ірімшік. Сэндвичке және тоқашқа.' },
  { id: '9', name: 'Батон', unit: '1 дана', price: 190, emoji: '🥖', category: 'Нан', description: 'Таңертең пісірілген қытырлақ батон.' },
  { id: '10', name: 'Круассан', unit: '2 дана', price: 690, emoji: '🥐', category: 'Нан', description: 'Майлы, қабатты круассан. Кофемен бірге керемет.' },
];
