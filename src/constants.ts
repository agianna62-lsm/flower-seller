import { Product, Review, Order } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '우아한 백합 축하 화환',
    category: '화환',
    purpose: ['축하'],
    price: 120000,
    image: 'https://images.unsplash.com/photo-1525310238806-e156c1fef88c?auto=format&fit=crop&q=80&w=800',
    description: '고귀한 백합을 중심으로 계절별 최상급 생화와 그린 소재를 풍성하게 담아낸 프리미엄 축하 화환입니다. 순백의 백합은 성공과 번영을 상징하며, 개업식, 결혼식, 취임식 등 격식 있는 축하의 자리에 가장 품격 있는 선물이 됩니다. 장인의 손길로 정성스럽게 제작되어 보내시는 분의 깊은 마음을 전해드립니다.',
    isBest: true,
  },
  {
    id: '2',
    name: '더스티 로즈 바스켓',
    category: '꽃바구니',
    purpose: ['사랑', '축하'],
    price: 85000,
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=800',
    description: '은은한 핑크톤의 장미가 돋보이는 로맨틱한 바구니입니다.',
    isBest: true,
  },
  {
    id: '3',
    name: '순백의 위로 다발',
    category: '꽃다발',
    purpose: ['위로'],
    price: 55000,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800',
    description: '차분하고 정갈한 화이트 톤으로 마음을 전하는 꽃다발입니다.',
  },
  {
    id: '4',
    name: '클래식 레드 장미 100송이',
    category: '꽃다발',
    purpose: ['사랑'],
    price: 150000,
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&q=80&w=800',
    description: '변치 않는 사랑을 고백하는 가장 클래식한 선물입니다.',
    isBest: true,
  },
  {
    id: '5',
    name: '싱그러운 숲속 바구니',
    category: '꽃바구니',
    purpose: ['축하'],
    price: 95000,
    image: 'https://images.unsplash.com/photo-1523694553227-b182df099154?auto=format&fit=crop&q=80&w=800',
    description: '그린 소재를 듬뿍 담아 생동감 넘치는 디자인입니다.',
  },
  {
    id: '6',
    name: '단아한 국화 조화 화환',
    category: '화환',
    purpose: ['위로'],
    price: 100000,
    image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&q=80&w=800',
    description: '정중한 예우를 갖추어 제작한 위로의 화환입니다.',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: '김지현',
    content: '배송 전에 사진 보내주셔서 안심했어요. 꽃도 너무 싱싱하고 예쁘네요!',
    image: 'https://images.unsplash.com/photo-1583327311174-e336a1670ef1?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-20',
    rating: 5,
  },
  {
    id: 'r2',
    userName: '이민호',
    content: '어머니 생신 선물로 드렸는데 너무 좋아하셨습니다. 감사합니다.',
    image: 'https://images.unsplash.com/photo-1591880911720-41e43b195220?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-18',
    rating: 5,
  },
  {
    id: 'r3',
    userName: '박수진',
    content: '급하게 주문했는데 시간 맞춰 잘 배송해주셨어요.',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-15',
    rating: 4,
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    orderNumber: 'ORD-20240325-001',
    status: '배송완료',
    productName: '더스티 로즈 바스켓',
    deliveryDate: '2024-03-25',
    realPhoto: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=800',
  },
];
