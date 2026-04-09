export type Category = '화환' | '꽃바구니' | '꽃다발';
export type Purpose = '축하' | '위로' | '사랑' | '전체';

export interface Product {
  id: string;
  name: string;
  category: Category;
  purpose: Purpose[];
  price: number;
  image: string;
  description: string;
  isBest?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  content: string;
  image: string;
  date: string;
  rating: number;
}

export interface Order {
  orderNumber: string;
  status: '결제완료' | '상품준비중' | '배송중' | '배송완료';
  productName: string;
  deliveryDate: string;
  realPhoto?: string;
}
