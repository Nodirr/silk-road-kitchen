import { MenuItem } from '../types/menu';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'tashkent-plov',
    name: 'Tashkent Plov',
    category: 'Mains',
    price: 45000,
    prepTime: 60,
    description: 'The king of Uzbek cuisine. Slow-cooked rice with tender lamb, yellow carrots, and traditional spices.',
    ingredients: ['Lamb', 'Rice', 'Yellow Carrots', 'Onions', 'Cumin'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk Salad',
    category: 'Salads',
    price: 15000,
    prepTime: 10,
    description: 'A refreshing salad of thinly sliced tomatoes, onions, and hot peppers. The perfect companion for Plov.',
    ingredients: ['Tomatoes', 'Onions', 'Chili Pepper', 'Basil'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'somsa',
    name: 'Somsa',
    category: 'Mains',
    price: 12000,
    prepTime: 25,
    description: 'Crispy flaky pastry filled with minced lamb and onions, baked in a traditional tandoor oven.',
    ingredients: ['Flour', 'Lamb', 'Onions', 'Spices'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'shashlik',
    name: 'Shashlik (Beef)',
    category: 'Mains',
    price: 35000,
    prepTime: 20,
    description: 'Skewered and grilled cubes of marinated beef served with pickled onions.',
    ingredients: ['Beef', 'Vinegar', 'Onions', 'Spices'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Mains',
    price: 38000,
    prepTime: 30,
    description: 'Hearty hand-pulled noodle soup with beef and a variety of sautéed vegetables.',
    ingredients: ['Hand-pulled Noodles', 'Beef', 'Bell Peppers', 'Radish', 'Celery'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'non-bread',
    name: 'Non (Uzbek Bread)',
    category: 'Mains',
    price: 5000,
    prepTime: 5,
    description: 'Traditional round bread baked in a clay oven with a crispy crust and soft center.',
    ingredients: ['Flour', 'Water', 'Yeast', 'Sesame Seeds'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    category: 'Drinks',
    price: 8000,
    prepTime: 5,
    description: 'Traditional Uzbek green tea served in a porcelain teapot with small bowls (pialas).',
    ingredients: ['Green Tea Leaves', 'Water'],
    image: require('../../assets/images/icon.png'), // Placeholder
  },
];
