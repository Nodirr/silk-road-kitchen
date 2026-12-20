export type MenuCategory = 'Mains' | 'Salads' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number; // in UZS
  prepTime: number; // in minutes
  description: string;
  ingredients: string[];
  image: any; // Local require() for images
}
