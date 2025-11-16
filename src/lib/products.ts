export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const products: Product[] = [
  {
    id: 'spoon-white-plastic',
    name: 'Spoons (Plastic)',
    description: 'High-quality, durable white plastic spoons, perfect for parties and events.',
    price: 20,
  },
  {
    id: 'plastic-carry-bag',
    name: 'Carry Bag (Plastic for grocery)',
    description: 'Versatile and strong plastic carry bags available in a variety of sizes to suit your needs.',
    price: 115,
  },
  {
    id: 'paper-dish-silver',
    name: 'Paper dish (for snacks)',
    description: 'Disposable paper and elegant silver-coated dishes for any occasion.',
    price: 12,
  },
  {
    id: 'silver-insulated-bag',
    name: 'Insulated small bag (for pacaking food)',
    description: 'Keep your food warm with these silver insulated bags, ideal for food delivery and parcels.',
    price: 65,
  },
  {
    id: 'paper-glass-55',
    name: 'Paper glass size 55 pack',
    description: 'A bulk pack of 55ml paper glasses, suitable for serving water or other beverages.',
    price: 1100,
  },
  {
    id: 'water-glass-diamond',
    name: 'Water glass',
    description: 'Stylish diamond-patterned plastic water glasses available in 250ml, 300ml, and 350ml sizes.',
    price: 35,
  },
  {
    id: 'plastic-dron-blow',
    name: 'Plastic dron',
    description: 'A wide range of plastic and silver-coated bowls (drons) in all sizes.',
    price: 25,
  },
];
