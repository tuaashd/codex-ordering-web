import type { Category, MenuItem, RestaurantInfo } from '../types';

export const restaurantInfo: RestaurantInfo = {
  name: '巷口小馆',
  isOpen: true,
  tableNo: 'A08 桌',
  dineInHint: '堂食点餐 · 下单后由店员送达桌边',
  notice: '今日推荐：砂锅牛腩饭，出餐约 18 分钟。',
  heroImage:
    'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=1400&q=80',
};

export const categories: Category[] = [
  { id: 'signature', name: '招牌推荐' },
  { id: 'rice', name: '主食' },
  { id: 'snack', name: '小吃' },
  { id: 'drink', name: '饮品' },
  { id: 'dessert', name: '甜品' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'braised-beef-rice',
    categoryId: 'signature',
    name: '砂锅牛腩饭',
    description: '慢炖牛腩、浓郁酱汁，配一颗流心蛋。',
    price: 38,
    prepTime: 18,
    optionGroups: [
      {
        id: 'spice',
        name: '辣度',
        required: true,
        choices: [
          { id: 'mild', label: '微辣', isDefault: true },
          { id: 'medium', label: '中辣' },
          { id: 'hot', label: '重辣' },
        ],
      },
      {
        id: 'egg',
        name: '加料',
        choices: [
          { id: 'no-extra', label: '不加', isDefault: true },
          { id: 'double-egg', label: '加流心蛋', priceDelta: 4 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'scallion-noodle',
    categoryId: 'signature',
    name: '葱油拌面',
    description: '现熬葱油拌细面，清香不腻。',
    price: 26,
    prepTime: 12,
    optionGroups: [
      {
        id: 'protein',
        name: '配料',
        required: true,
        choices: [
          { id: 'plain', label: '原味', isDefault: true },
          { id: 'with-pork', label: '加卤肉', priceDelta: 6 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'pepper-beef-pot',
    categoryId: 'signature',
    name: '黑椒牛柳锅',
    description: '现炒牛柳配洋葱青椒，锅气更足。',
    price: 42,
    prepTime: 16,
    optionGroups: [
      {
        id: 'rice-size',
        name: '饭量',
        required: true,
        choices: [
          { id: 'regular', label: '标准', isDefault: true },
          { id: 'large', label: '加饭', priceDelta: 3 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1604908814163-3b5aa9b1f96d?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'shrimp-omelet-rice',
    categoryId: 'signature',
    name: '虾仁滑蛋饭',
    description: '嫩滑鸡蛋裹着虾仁，咸鲜下饭。',
    price: 36,
    prepTime: 14,
    optionGroups: [
      {
        id: 'sauce',
        name: '酱汁',
        required: true,
        choices: [
          { id: 'light', label: '清爽', isDefault: true },
          { id: 'rich', label: '浓香' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'chicken-rice',
    categoryId: 'rice',
    name: '藤椒鸡腿饭',
    description: '嫩煎鸡腿配藤椒汁，微麻鲜香。',
    price: 34,
    prepTime: 15,
    optionGroups: [
      {
        id: 'pepper-level',
        name: '椒麻度',
        required: true,
        choices: [
          { id: 'gentle', label: '轻麻', isDefault: true },
          { id: 'classic', label: '经典' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'tomato-beef-rice',
    categoryId: 'rice',
    name: '番茄肥牛饭',
    description: '酸甜番茄汤底，肥牛铺满米饭。',
    price: 32,
    prepTime: 15,
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80',
    isSoldOut: true,
    isRecommended: false,
  },
  {
    id: 'mushroom-braised-chicken-rice',
    categoryId: 'rice',
    name: '香菇黄焖鸡饭',
    description: '鸡腿肉软嫩入味，酱香浓厚。',
    price: 33,
    prepTime: 17,
    optionGroups: [
      {
        id: 'rice-level',
        name: '份量',
        required: true,
        choices: [
          { id: 'normal', label: '标准', isDefault: true },
          { id: 'bigger', label: '加量', priceDelta: 4 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'curry-pork-cutlet-rice',
    categoryId: 'rice',
    name: '咖喱猪排饭',
    description: '微辣日式咖喱配现炸猪排。',
    price: 35,
    prepTime: 16,
    optionGroups: [
      {
        id: 'curry-level',
        name: '咖喱浓度',
        required: true,
        choices: [
          { id: 'soft', label: '柔和', isDefault: true },
          { id: 'rich', label: '浓郁' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'crispy-wings',
    categoryId: 'snack',
    name: '脆皮鸡翅',
    description: '外皮酥脆，撒海盐黑椒。',
    price: 22,
    prepTime: 10,
    optionGroups: [
      {
        id: 'wings-size',
        name: '份量',
        required: true,
        choices: [
          { id: 'half', label: '半份', isDefault: true },
          { id: 'full', label: '整份', priceDelta: 12 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1562967916-eb82221dfb36?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'pickled-cucumber',
    categoryId: 'snack',
    name: '冰镇拍黄瓜',
    description: '蒜香清爽，适合搭配主食。',
    price: 12,
    prepTime: 6,
    image:
      'https://images.unsplash.com/photo-1609501676725-7186f734dbef?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'seaweed-fries',
    categoryId: 'snack',
    name: '海苔薯条',
    description: '现炸粗薯配海苔粉，咸香酥脆。',
    price: 16,
    prepTime: 9,
    optionGroups: [
      {
        id: 'dip',
        name: '蘸酱',
        choices: [
          { id: 'none', label: '不加', isDefault: true },
          { id: 'ketchup', label: '番茄酱' },
          { id: 'truffle', label: '松露酱', priceDelta: 3 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'crispy-tofu',
    categoryId: 'snack',
    name: '椒盐豆腐',
    description: '外酥里嫩，撒上蒜酥和椒盐。',
    price: 18,
    prepTime: 8,
    image:
      'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'plum-tea',
    categoryId: 'drink',
    name: '桂花酸梅汤',
    description: '冷萃乌梅，入口清甜回甘。',
    price: 15,
    prepTime: 4,
    optionGroups: [
      {
        id: 'ice',
        name: '温度',
        required: true,
        choices: [
          { id: 'iced', label: '冰', isDefault: true },
          { id: 'less-ice', label: '少冰' },
          { id: 'room', label: '常温' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'lemon-tea',
    categoryId: 'drink',
    name: '手打柠檬茶',
    description: '现切香水柠檬，茶感更足。',
    price: 18,
    prepTime: 4,
    optionGroups: [
      {
        id: 'sweetness',
        name: '甜度',
        required: true,
        choices: [
          { id: 'low', label: '少糖', isDefault: true },
          { id: 'normal', label: '标准' },
          { id: 'high', label: '加甜' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'green-grape-fizz',
    categoryId: 'drink',
    name: '青提气泡水',
    description: '清爽青提果香，冰镇更适合佐餐。',
    price: 16,
    prepTime: 4,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'iced-latte',
    categoryId: 'drink',
    name: '海盐冰拿铁',
    description: '奶香和咖啡平衡，顶部轻覆海盐奶沫。',
    price: 20,
    prepTime: 5,
    optionGroups: [
      {
        id: 'milk',
        name: '奶基底',
        required: true,
        choices: [
          { id: 'fresh', label: '鲜奶', isDefault: true },
          { id: 'oat', label: '燕麦奶', priceDelta: 4 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'milk-pudding',
    categoryId: 'dessert',
    name: '焦糖牛乳布丁',
    description: '细腻奶香，焦糖微苦平衡甜度。',
    price: 16,
    prepTime: 6,
    optionGroups: [
      {
        id: 'topping',
        name: '加料',
        choices: [
          { id: 'none', label: '原味', isDefault: true },
          { id: 'fruit', label: '加水果', priceDelta: 3 },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
  {
    id: 'mango-sago',
    categoryId: 'dessert',
    name: '芒果西米露',
    description: '大块芒果与椰奶西米，冰爽收尾。',
    price: 19,
    prepTime: 7,
    image:
      'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=80',
    isSoldOut: true,
    isRecommended: false,
  },
  {
    id: 'sesame-tangyuan',
    categoryId: 'dessert',
    name: '黑芝麻汤圆',
    description: '现煮软糯外皮，芝麻流心更香。',
    price: 15,
    prepTime: 9,
    optionGroups: [
      {
        id: 'serving',
        name: '甜度',
        required: true,
        choices: [
          { id: 'light', label: '轻甜', isDefault: true },
          { id: 'classic', label: '标准' },
        ],
      },
    ],
    image:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: true,
  },
  {
    id: 'coconut-jelly',
    categoryId: 'dessert',
    name: '椰香冻冻杯',
    description: '椰奶冻配芒果丁，清甜不腻。',
    price: 17,
    prepTime: 6,
    image:
      'https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=900&q=80',
    isSoldOut: false,
    isRecommended: false,
  },
];
