import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  description: string;
  shortDesc: string;
  images: string[];
  category: 'single' | 'set';
  options?: ProductOption[];
  engravingConfig?: EngravingConfig;
  details: {
    size: string;
    material: string;
    shipping: string;
  };
}

export interface ProductOption {
  id: string;
  label: string;
  values: string[];
}

export interface EngravingConfig {
  maxChars: number;
  fonts: string[];
  guideWidth: number;
  guideHeight: number;
  guideX: number;
  guideY: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedOptions: Record<string, string>;
  engraving?: {
    text: string;
    font: string;
    posX: number;
    posY: number;
  };
  previewImage?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'admin';
  text: string;
  imageUrl?: string;
  timestamp: string;
}

interface StoreState {
  cart: CartItem[];
  orders: Order[];
  chatMessages: ChatMessage[];
  chatOpen: boolean;

  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  updateCartItem: (index: number, item: CartItem) => void;

  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  toggleChat: () => void;
  setChatOpen: (open: boolean) => void;
}

export const useStore = create<StoreState>((set) => ({
  cart: [],
  orders: [],
  chatMessages: [
    {
      id: '1',
      sender: 'admin',
      text: '안녕하세요, 카라멜버터입니다. 궁금한 점이 있으시면 편하게 말씀해 주세요.',
      timestamp: new Date().toISOString(),
    },
  ],
  chatOpen: false,

  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  removeFromCart: (index) =>
    set((state) => ({ cart: state.cart.filter((_, i) => i !== index) })),
  clearCart: () => set({ cart: [] }),
  updateCartItem: (index, item) =>
    set((state) => ({
      cart: state.cart.map((c, i) => (i === index ? item : c)),
    })),

  placeOrder: (order) =>
    set((state) => ({
      orders: [
        ...state.orders,
        {
          ...order,
          id: `ORD-${Date.now()}`,
          status: 'pending',
          createdAt: new Date().toISOString(),
        },
      ],
      cart: [],
    })),

  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    })),

  addChatMessage: (msg) =>
    set((state) => ({
      chatMessages: [
        ...state.chatMessages,
        {
          ...msg,
          id: `msg-${Date.now()}`,
          timestamp: new Date().toISOString(),
        },
      ],
    })),

  toggleChat: () => set((state) => ({ chatOpen: !state.chatOpen })),
  setChatOpen: (open) => set({ chatOpen: open }),
}));
