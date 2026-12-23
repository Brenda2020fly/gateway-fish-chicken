export type MenuCategory = "fish" | "chicken" | "sides";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  tag?: string;
  emoji: string;
}