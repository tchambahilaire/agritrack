// Types utilisateur
export interface User {
  id: string
  name: string
  email: string
  role: 'ADMIN' | 'FARMER' | 'CONSUMER' | 'BUYER'
  phone?: string
  location?: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

// Types produit
export interface Product {
  id: string
  name: string
  description: string
  category: string
  price: number
  unit: string
  quantity: number
  images: string[]
  status: 'AVAILABLE' | 'SOLD' | 'RESERVED'
  origin: string
  farmerId: string
  farmer: Farmer
  score: number
  stock: number
  traceability: Traceability[]
  reviews: Review[]
  createdAt: string
  updatedAt: string
}

// Types agriculteur
export interface Farmer {
  id: string
  userId: string
  user: User
  farmName: string
  farmLocation: string
  farmSize: number
  crops: string[]
  certification?: string
  description: string
  rating: number
  totalSales: number
  isVerified: boolean
  products: Product[]
  reviews: Review[]
  createdAt: string
  updatedAt: string
}

// Types traçabilité
export interface Traceability {
  id: string
  productId: string
  product: Product
  step: string
  description: string
  location: string
  date: string
  image?: string
  verifiedBy?: string
  createdAt: string
}

// Types commande
export interface Order {
  id: string
  orderNumber: string
  userId: string
  user: User
  items: OrderItem[]
  total: number
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  deliveryAddress: string
  deliveryDate?: string
  paymentMethod: string
  paymentStatus: string
  notes?: string
  createdAt: string
  updatedAt: string
}

// Types review
export interface Review {
  id: string
  userId: string
  user: User
  productId?: string
  product?: Product
  farmerId?: string
  farmer?: Farmer
  rating: number
  comment: string
  createdAt: string
}

// Types notification
export interface Notification {
  id: string
  userId: string
  user: User
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error' | 'message'
  read: boolean
  link?: string
  createdAt: string
}

// Types paiement
export interface Payment {
  id: string
  orderId: string
  order: Order
  userId: string
  user: User
  amount: number
  phone: string
  provider: 'ORANGE' | 'MTN' | 'CARTE' | 'CASH'
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
  reference: string
  createdAt: string
}
