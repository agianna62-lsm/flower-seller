import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flower2, 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  MessageCircle, 
  Instagram, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  Camera, 
  Truck, 
  Calendar,
  ChevronDown
} from 'lucide-react';
import { cn, formatPrice } from './lib/utils';
import { PRODUCTS, REVIEWS, MOCK_ORDERS } from './constants';
import { Category, Purpose, Product } from './types';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: string, setActivePage: (p: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'main', label: '홈' },
    { id: 'category', label: '상품보기' },
    { id: 'review', label: '갤러리' },
    { id: 'tracking', label: '주문조회' },
    { id: 'faq', label: '고객지원' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "glass-nav py-3" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button 
          onClick={() => setActivePage('main')}
          className="flex items-center gap-2 group"
        >
          <Flower2 className="w-8 h-8 text-dusty-rose group-hover:rotate-12 transition-transform" />
          <span className="text-2xl font-serif tracking-tighter text-sage-green">꽃파는 여인</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={cn(
                "text-sm font-medium tracking-widest transition-colors hover:text-dusty-rose",
                activePage === item.id ? "text-dusty-rose" : "text-sage-green/70"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-dusty-rose/10 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-ivory z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-3xl font-serif text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-sage-green text-ivory/80 py-20 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <Flower2 className="w-6 h-6 text-dusty-rose" />
          <span className="text-xl font-serif text-ivory">꽃파는 여인</span>
        </div>
        <p className="max-w-md leading-relaxed mb-8">
          우리는 꽃을 파는 것이 아니라, 당신의 마음을 정성스럽게 빚어 전달합니다. 
          장인의 손길이 닿은 프리미엄 플라워 서비스를 경험해보세요.
        </p>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-sage-green transition-all">
            <Instagram className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-sage-green transition-all">
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div>
        <h4 className="text-ivory font-serif text-lg mb-6">Contact</h4>
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> 1588-0000</li>
          <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> 서울특별시 강남구 꽃길 123</li>
          <li className="flex items-center gap-3"><Clock className="w-4 h-4" /> 평일 09:00 - 20:00 / 주말 09:00 - 18:00</li>
        </ul>
      </div>

      <div>
        <h4 className="text-ivory font-serif text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-sm">
          <li><button className="hover:text-dusty-rose transition-colors">이용약관</button></li>
          <li><button className="hover:text-dusty-rose transition-colors">개인정보처리방침</button></li>
          <li><button className="hover:text-dusty-rose transition-colors">배송안내</button></li>
          <li><button className="hover:text-dusty-rose transition-colors">대량주문문의</button></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-ivory/10 text-xs text-center">
      © 2024 꽃파는 여인. All Rights Reserved.
    </div>
  </footer>
);

const FloatingCTA = () => (
  <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="w-14 h-14 bg-[#FEE500] text-[#3c1e1e] rounded-full shadow-xl flex items-center justify-center"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
    </motion.button>
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="w-14 h-14 bg-dusty-rose text-white rounded-full shadow-xl flex items-center justify-center"
    >
      <ShoppingBag className="w-6 h-6" />
    </motion.button>
  </div>
);

// --- Page Sections ---

const Hero = ({ onShopNow }: { onShopNow: () => void }) => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <motion.div 
      initial={{ scale: 1.1, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 2 }}
      className="absolute inset-0 z-0"
    >
      <img 
        src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=2000" 
        alt="Hero Background"
        className="w-full h-full object-cover brightness-[0.85]"
      />
    </motion.div>
    
    <div className="relative z-10 text-center px-6">
      <motion.span 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-ivory tracking-[0.3em] uppercase text-sm mb-6 block"
      >
        Artisan Flower Gallery
      </motion.span>
      <motion.h1 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-5xl md:text-8xl font-serif text-ivory mb-10 leading-tight"
      >
        마음을 빚는 <br /> <span className="italic">꽃파는 여인</span>
      </motion.h1>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="flex flex-col md:flex-row items-center justify-center gap-6"
      >
        <button 
          onClick={onShopNow}
          className="px-10 py-4 bg-ivory text-sage-green rounded-full font-medium tracking-widest hover:bg-dusty-rose hover:text-white transition-all duration-500"
        >
          오늘의 꽃 선물하기
        </button>
        <button className="px-10 py-4 border border-ivory text-ivory rounded-full font-medium tracking-widest hover:bg-ivory/10 transition-all">
          무료 배송 상담
        </button>
      </motion.div>
    </div>

    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ivory/50"
    >
      <ChevronDown className="w-8 h-8" />
    </motion.div>
  </section>
);

const TrustSection = () => (
  <section className="py-32 px-6 bg-white">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
      <div className="text-center group">
        <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-dusty-rose/10 transition-colors">
          <Camera className="w-8 h-8 text-dusty-rose" />
        </div>
        <h3 className="text-2xl font-serif mb-4">실물 사진 전송</h3>
        <p className="text-sage-green/60 leading-relaxed">
          배송 전, 제작된 실제 상품의 사진을 <br /> 고객님께 먼저 전송해 드립니다.
        </p>
      </div>
      <div className="text-center group">
        <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-dusty-rose/10 transition-colors">
          <Truck className="w-8 h-8 text-dusty-rose" />
        </div>
        <h3 className="text-2xl font-serif mb-4">전국 무료 배송</h3>
        <p className="text-sage-green/60 leading-relaxed">
          전국 어디든 정해진 시간에 맞춰 <br /> 안전하고 신속하게 배달합니다.
        </p>
      </div>
      <div className="text-center group">
        <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-dusty-rose/10 transition-colors">
          <Calendar className="w-8 h-8 text-dusty-rose" />
        </div>
        <h3 className="text-2xl font-serif mb-4">예약 배송 시스템</h3>
        <p className="text-sage-green/60 leading-relaxed">
          원하시는 날짜와 시간을 지정하여 <br /> 소중한 순간을 놓치지 마세요.
        </p>
      </div>
    </div>
  </section>
);

const ProductGrid = ({ products, title }: { products: Product[], title: string }) => (
  <section className="py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-16">
        <div>
          <span className="text-dusty-rose tracking-widest text-xs uppercase mb-2 block">Our Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif">{title}</h2>
        </div>
        <button className="text-sm tracking-widest flex items-center gap-2 hover:text-dusty-rose transition-colors">
          VIEW ALL <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map((product) => (
          <motion.div 
            key={product.id}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {product.isBest && (
                <span className="absolute top-4 left-4 bg-dusty-rose text-white text-[10px] tracking-widest px-3 py-1 rounded-full">
                  BEST
                </span>
              )}
              <div className="absolute inset-0 bg-sage-green/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="px-8 py-3 bg-ivory text-sage-green rounded-full text-sm tracking-widest">
                  상세보기
                </button>
              </div>
            </div>
            <div className="text-center">
              <span className="text-[10px] text-sage-green/40 tracking-[0.2em] uppercase mb-2 block">
                {product.category}
              </span>
              <h4 className="text-xl font-serif mb-2">{product.name}</h4>
              <p className="text-dusty-rose font-medium">{formatPrice(product.price)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CategoryPage = ({ onSelectProduct }: { onSelectProduct: (p: Product) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | '전체'>('전체');
  const [selectedPurpose, setSelectedPurpose] = useState<Purpose>('전체');

  const filteredProducts = PRODUCTS.filter(p => {
    const catMatch = selectedCategory === '전체' || p.category === selectedCategory;
    const purpMatch = selectedPurpose === '전체' || p.purpose.includes(selectedPurpose);
    return catMatch && purpMatch;
  });

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif mb-6">전체 상품 보기</h2>
          <p className="text-sage-green/60">당신의 소중한 순간에 어울리는 꽃을 찾아보세요.</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 border-y border-sage-green/10 py-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {['전체', '화환', '꽃바구니', '꽃다발'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm tracking-widest transition-all",
                  selectedCategory === cat 
                    ? "bg-sage-green text-ivory" 
                    : "bg-ivory border border-sage-green/10 hover:border-dusty-rose"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {['전체', '축하', '위로', '사랑'].map((purp) => (
              <button
                key={purp}
                onClick={() => setSelectedPurpose(purp as any)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm tracking-widest transition-all",
                  selectedPurpose === purp 
                    ? "bg-dusty-rose text-white" 
                    : "bg-ivory border border-sage-green/10 hover:border-dusty-rose"
                )}
              >
                #{purp}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <motion.div 
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={product.id}
              className="group cursor-pointer"
              onClick={() => onSelectProduct(product)}
            >
              <div className="relative aspect-square overflow-hidden rounded-xl mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-sage-green/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-ivory text-xs tracking-widest">상세보기</span>
                </div>
              </div>
              <h5 className="font-serif text-lg mb-1">{product.name}</h5>
              <p className="text-dusty-rose text-sm">{formatPrice(product.price)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ReviewPage = () => (
  <div className="pt-32 pb-20 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-serif mb-6">배송 갤러리</h2>
        <p className="text-sage-green/60">실제 고객님들께 전달된 소중한 마음의 기록입니다.</p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {REVIEWS.map((review) => (
          <motion.div 
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="break-inside-avoid bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <img src={review.image} alt="Review" className="w-full rounded-xl mb-6" />
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-4 h-4", i < review.rating ? "fill-dusty-rose text-dusty-rose" : "text-gray-200")} />
              ))}
            </div>
            <p className="text-sage-green/80 text-sm leading-relaxed mb-6 italic">"{review.content}"</p>
            <div className="flex items-center justify-between text-xs text-sage-green/40">
              <span className="font-medium">{review.userName} 고객님</span>
              <span>{review.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const TrackingPage = () => {
  const [orderNum, setOrderNum] = useState('');
  const [result, setResult] = useState<typeof MOCK_ORDERS[0] | null>(null);

  const handleSearch = () => {
    const found = MOCK_ORDERS.find(o => o.orderNumber === orderNum);
    setResult(found || null);
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-[80vh]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">주문/배송 조회</h2>
          <p className="text-sage-green/60 text-sm">주문 번호를 입력하여 배송 상태와 실물 사진을 확인하세요.</p>
        </div>

        <div className="flex gap-4 mb-12">
          <input 
            type="text" 
            placeholder="ORD-YYYYMMDD-XXX"
            value={orderNum}
            onChange={(e) => setOrderNum(e.target.value)}
            className="flex-1 bg-white border border-sage-green/10 rounded-full px-8 py-4 focus:outline-none focus:border-dusty-rose transition-colors"
          />
          <button 
            onClick={handleSearch}
            className="px-10 py-4 bg-sage-green text-ivory rounded-full tracking-widest hover:bg-dusty-rose transition-colors"
          >
            조회하기
          </button>
        </div>

        {result ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-sage-green/5"
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden">
                <img src={result.realPhoto} alt="Real Delivery" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-sage-green/80 backdrop-blur-md text-ivory text-[10px] px-3 py-1 rounded-full">
                  실제 배송 사진
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="mb-6">
                  <span className="text-dusty-rose text-xs tracking-widest uppercase mb-2 block">Status</span>
                  <h3 className="text-3xl font-serif text-sage-green">{result.status}</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between border-b border-sage-green/5 pb-2">
                    <span className="text-sage-green/40">상품명</span>
                    <span>{result.productName}</span>
                  </div>
                  <div className="flex justify-between border-b border-sage-green/5 pb-2">
                    <span className="text-sage-green/40">배송일</span>
                    <span>{result.deliveryDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-sage-green/5 pb-2">
                    <span className="text-sage-green/40">주문번호</span>
                    <span>{result.orderNumber}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : orderNum && (
          <div className="text-center py-20 text-sage-green/40 italic">
            해당 주문 번호로 조회된 내역이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

const FAQPage = () => {
  const faqs = [
    { q: "배송 시간 지정이 가능한가요?", a: "네, 주문 시 원하시는 날짜와 시간을 선택하실 수 있습니다. 다만, 당일 주문의 경우 최소 3시간 전에는 주문을 완료해주셔야 정확한 시간에 배송이 가능합니다." },
    { q: "배송 전 사진 서비스는 어떻게 이용하나요?", a: "모든 주문 고객님께 기본으로 제공되는 서비스입니다. 상품 제작이 완료되면 카카오톡이나 문자로 실물 사진을 전송해 드립니다." },
    { q: "전국 어디든 배송이 되나요?", a: "네, 전국 700여 개의 엄선된 가맹점 네트워크를 통해 전국 어디든 신속하게 배송해 드립니다. (도서 산간 지역은 추가 배송비가 발생할 수 있습니다.)" },
    { q: "취소 및 환불 규정은 어떻게 되나요?", a: "생화 특성상 제작이 시작된 이후에는 취소가 어렵습니다. 배송 24시간 전까지는 100% 환불이 가능하며, 그 이후에는 제작 진행 상황에 따라 차등 적용됩니다." },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif mb-6">자주 묻는 질문</h2>
          <p className="text-sage-green/60">궁금하신 점을 빠르게 확인해보세요.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-sage-green/10">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-serif group-hover:text-dusty-rose transition-colors">{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 transition-transform", openIndex === i && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-sage-green/60 leading-relaxed text-sm">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const ReservationModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-sage-green/40 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-ivory w-full max-w-lg rounded-3xl p-10 shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-sage-green/5 rounded-full">
          <X className="w-6 h-6" />
        </button>
        
        <h3 className="text-3xl font-serif mb-2">꽃 예약하기</h3>
        <p className="text-sage-green/60 text-sm mb-8">소중한 날, 정성을 다해 준비해 드립니다.</p>
        
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('예약이 접수되었습니다. 곧 연락드리겠습니다.'); onClose(); }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs tracking-widest text-sage-green/40 uppercase">성함</label>
              <input type="text" required className="w-full bg-white border border-sage-green/10 rounded-xl px-4 py-3 focus:outline-none focus:border-dusty-rose" />
            </div>
            <div className="space-y-2">
              <label className="text-xs tracking-widest text-sage-green/40 uppercase">연락처</label>
              <input type="tel" required className="w-full bg-white border border-sage-green/10 rounded-xl px-4 py-3 focus:outline-none focus:border-dusty-rose" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs tracking-widest text-sage-green/40 uppercase">배송 희망 날짜</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dusty-rose" />
              <input type="date" required className="w-full bg-white border border-sage-green/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-dusty-rose" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs tracking-widest text-sage-green/40 uppercase">배송 희망 시간</label>
            <select className="w-full bg-white border border-sage-green/10 rounded-xl px-4 py-3 focus:outline-none focus:border-dusty-rose appearance-none">
              <option>오전 (09:00 - 12:00)</option>
              <option>오후 (12:00 - 18:00)</option>
              <option>저녁 (18:00 - 20:00)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs tracking-widest text-sage-green/40 uppercase">요청사항</label>
            <textarea className="w-full bg-white border border-sage-green/10 rounded-xl px-4 py-3 focus:outline-none focus:border-dusty-rose h-24 resize-none" placeholder="메시지 카드 내용이나 특별한 요청사항을 적어주세요."></textarea>
          </div>

          <button type="submit" className="w-full py-4 bg-sage-green text-ivory rounded-xl tracking-[0.2em] font-medium hover:bg-dusty-rose transition-colors">
            예약 신청하기
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

const ProductDetailModal = ({ product, onClose, onOrder }: { product: Product | null, onClose: () => void, onOrder: () => void }) => {
  if (!product) return null;
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-sage-green/40 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-ivory w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
      >
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-ivory/80 backdrop-blur-md rounded-full hover:bg-dusty-rose hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 p-10 flex flex-col justify-center">
          <span className="text-dusty-rose tracking-widest text-xs uppercase mb-2 block">{product.category}</span>
          <h3 className="text-4xl font-serif mb-4">{product.name}</h3>
          <p className="text-2xl text-sage-green font-medium mb-8">{formatPrice(product.price)}</p>
          
          <div className="mb-10">
            <h4 className="text-xs tracking-widest text-sage-green/40 uppercase mb-3">Product Description</h4>
            <p className="text-sage-green/70 leading-relaxed">
              {product.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-10">
            {product.purpose.map(p => (
              <span key={p} className="px-3 py-1 bg-sage-green/5 text-sage-green/60 text-[10px] tracking-widest rounded-full">#{p}</span>
            ))}
          </div>
          
          <button 
            onClick={() => { onClose(); onOrder(); }}
            className="w-full py-4 bg-sage-green text-ivory rounded-xl tracking-[0.2em] font-medium hover:bg-dusty-rose transition-colors"
          >
            지금 바로 예약하기
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [activePage, setActivePage] = useState('main');
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'main':
        return (
          <>
            <Hero onShopNow={() => setIsReservationOpen(true)} />
            <TrustSection />
            <section className="py-32 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-16">
                  <div>
                    <span className="text-dusty-rose tracking-widest text-xs uppercase mb-2 block">Our Collection</span>
                    <h2 className="text-4xl md:text-5xl font-serif">Best Sellers</h2>
                  </div>
                  <button 
                    onClick={() => setActivePage('category')}
                    className="text-sm tracking-widest flex items-center gap-2 hover:text-dusty-rose transition-colors"
                  >
                    VIEW ALL <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {PRODUCTS.filter(p => p.isBest).map((product) => (
                    <motion.div 
                      key={product.id}
                      whileHover={{ y: -10 }}
                      className="group cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {product.isBest && (
                          <span className="absolute top-4 left-4 bg-dusty-rose text-white text-[10px] tracking-widest px-3 py-1 rounded-full">
                            BEST
                          </span>
                        )}
                        <div className="absolute inset-0 bg-sage-green/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button className="px-8 py-3 bg-ivory text-sage-green rounded-full text-sm tracking-widest">
                            상세보기
                          </button>
                        </div>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-sage-green/40 tracking-[0.2em] uppercase mb-2 block">
                          {product.category}
                        </span>
                        <h4 className="text-xl font-serif mb-2">{product.name}</h4>
                        <p className="text-dusty-rose font-medium">{formatPrice(product.price)}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
            <section className="py-32 px-6 bg-sage-green text-ivory overflow-hidden">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
                <div className="flex-1">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-dusty-rose tracking-widest text-xs mb-6 block"
                  >
                    Our Philosophy
                  </motion.span>
                  <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">
                    꽃은 단순히 식물이 아니라, <br /> <span className="italic">누군가의 진심</span>입니다.
                  </h2>
                  <p className="text-ivory/60 leading-relaxed mb-12 max-w-lg">
                    우리는 매일 아침 가장 신선한 꽃을 선별하고, 
                    받는 이의 미소를 상상하며 한 송이 한 송이 정성을 다해 빚어냅니다. 
                    당신의 소중한 순간이 더욱 빛날 수 있도록, 꽃파는 여인이 함께하겠습니다.
                  </p>
                  <button className="text-sm tracking-[0.3em] border-b border-ivory/30 pb-2 hover:text-dusty-rose hover:border-dusty-rose transition-all">
                    브랜드 스토리 더보기
                  </button>
                </div>
                <div className="flex-1 relative">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=1000" 
                      alt="Philosophy" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-dusty-rose rounded-3xl -z-10 hidden md:block" />
                </div>
              </div>
            </section>
          </>
        );
      case 'category': return <CategoryPage onSelectProduct={setSelectedProduct} />;
      case 'review': return <ReviewPage />;
      case 'tracking': return <TrackingPage />;
      case 'faq': return <FAQPage />;
      default: return <Hero onShopNow={() => setIsReservationOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingCTA />
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onOrder={() => setIsReservationOpen(true)}
          />
        )}
      </AnimatePresence>
      
      {/* Quick Bottom Menu for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-ivory/90 backdrop-blur-md border-t border-sage-green/10 flex items-center justify-around py-4 z-40">
        <button onClick={() => setActivePage('category')} className="flex flex-col items-center gap-1">
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] tracking-tighter">주문하기</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px] tracking-tighter">상담하기</span>
        </button>
        <button onClick={() => setActivePage('tracking')} className="flex flex-col items-center gap-1">
          <Truck className="w-5 h-5" />
          <span className="text-[10px] tracking-tighter">배송조회</span>
        </button>
      </div>
    </div>
  );
}
