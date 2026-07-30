export interface CartItem {
  id: string;
  title: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  source: any;
}

let listeners: (() => void)[] = [];
let cartItems: CartItem[] = [
  {
    id: 'trend-1',
    title: "Brown Women's Sweater",
    size: 'Medium',
    color: 'Brown',
    price: 3500,
    quantity: 1,
    source: require('../assets/images/home/trend_brown.png'),
  },
  {
    id: 'trend-2',
    title: 'Grey Chunky Cardigan',
    size: 'Large',
    color: 'Grey',
    price: 3500,
    quantity: 1,
    source: require('../assets/images/home/trend_grey.png'),
  },
];

export const cartStore = {
  getCartItems() {
    return cartItems;
  },
  addToCart(item: Omit<CartItem, 'quantity'>) {
    const existing = cartItems.find(
      (i) => i.id === item.id && i.size === item.size && i.color === item.color
    );
    if (existing) {
      existing.quantity += 1;
    } else {
      cartItems.push({ ...item, quantity: 1 });
    }
    this.notify();
  },
  removeFromCart(id: string) {
    cartItems = cartItems.filter((item) => item.id !== id);
    this.notify();
  },
  updateQuantity(id: string, delta: number) {
    cartItems = cartItems.map((item) => {
      if (item.id === id) {
        const nextQty = item.quantity + delta;
        return { ...item, quantity: nextQty > 0 ? nextQty : 1 };
      }
      return item;
    });
    this.notify();
  },
  clearCart() {
    cartItems = [];
    this.notify();
  },
  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  notify() {
    listeners.forEach((l) => l());
  },
};
