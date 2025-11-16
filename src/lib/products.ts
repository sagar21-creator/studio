export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const products: Product[] = [
  {
    id: 'spoon-white-plastic',
    name: 'Plastic Spoons',
    description: 'High-quality, durable white plastic spoons, perfect for parties and events.',
    price: 20,
  },
  {
    id: 'plastic-carry-bag',
    name: 'Plastic Grocery Carry Bags',
    description: 'Versatile and strong plastic carry bags available in a variety of sizes to suit your needs.',
    price: 115,
  },
  {
    id: 'paper-dish-silver',
    name: 'Disposable Paper Dishes',
    description: 'Disposable paper and elegant silver-coated dishes for any occasion.',
    price: 12,
  },
  {
    id: 'silver-insulated-bag',
    name: 'Small Insulated Food Bag',
    description: 'Keep your food warm with these silver insulated bags, ideal for food delivery and parcels.',
    price: 65,
  },
  {
    id: 'paper-glass-55',
    name: 'Paper Glasses (55ml Pack)',
    description: 'A bulk pack of 55ml paper glasses, suitable for serving water or other beverages.',
    price: 1100,
  },
  {
    id: 'water-glass-diamond',
    name: 'Diamond-Pattern Water Glasses',
    description: 'Stylish diamond-patterned plastic water glasses available in 250ml, 300ml, and 350ml sizes.',
    price: 35,
  },
  {
    id: 'plastic-dron-blow',
    name: 'Plastic Bowls (Dron)',
    description: 'A wide range of plastic and silver-coated bowls (drons) in all sizes.',
    price: 25,
  },
];
