import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  ChefHat, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook,
  ChevronRight,
  Star,
  Users,
  Calendar
} from 'lucide-react';

// --- Types ---

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Drinks';
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

// --- Data ---

const MENU_ITEMS: MenuItem[] = [
  // APERITIVE
  {
    id: '1',
    name: 'Carpaccio de Vită',
    description: 'Fâșii subțiri de mușchi de vită, parmezan maturat 24 luni, rucola și ulei de trufe albe.',
    price: 48,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Bruschete Mixte',
    description: 'Roșii cherry, busuioc proaspăt, cremă de brânză fină și somon fume de captură.',
    price: 32,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '7',
    name: 'Burrata con Pomodori',
    description: 'Brânză Burrata cremoasă, roșii heirloom, pesto de busuioc și muguri de pin prăjiți.',
    price: 45,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&q=80&w=400'
  },
  
  // FEL PRINCIPAL
  {
    id: '3',
    name: 'Steak de Vită Premium',
    description: 'Mușchi de vită Uruguay la grătar, piure de cartofi cu trufe și sos de piper verde.',
    price: 115,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '4',
    name: 'Tagliatelle al Tartufo',
    description: 'Paste proaspete lucrate manual, unt artizanal, parmezan și trufe negre proaspete.',
    price: 72,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '8',
    name: 'Somon la Grătar',
    description: 'File de somon sălbatic, sparanghel sote și sos de lămâie cu capere.',
    price: 85,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '9',
    name: 'Risotto cu Fructe de Mare',
    description: 'Orez Carnaroli, creveți, calamari, midii și o atingere de șofran.',
    price: 78,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1595908129746-57ca1a63dd4d?auto=format&fit=crop&q=80&w=400'
  },
  
  // DESERTURI
  {
    id: '5',
    name: 'Tiramisu Clasico',
    description: 'Pișcoturi însiropate în espresso, cremă bogată de mascarpone și cacao premium.',
    price: 28,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '6',
    name: 'Chocolate Lava Cake',
    description: 'Prăjitură caldă cu ciocolată belgiană 70% și înghețată artizanală de vanilie.',
    price: 34,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '10',
    name: 'Cheesecake cu Fructe de Pădure',
    description: 'Cremă fină de brânză pe blat crocant de biscuiți, servit cu coulis de fructe.',
    price: 30,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=400'
  },

  // BAUTURI
  {
    id: '11',
    name: 'Limonadă cu Mentă',
    description: 'Suc de lămâie proaspăt stors, miere, mentă revigorantă și apă plată/minerală.',
    price: 18,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '12',
    name: 'Fresh de Portocale',
    description: '100% suc de portocale proaspăt stors, fără adaos de zahăr.',
    price: 22,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '13',
    name: 'Vin Roșu Cabernet',
    description: 'Un vin corpolent cu note de fructe negre și vanilie. Selecție privată.',
    price: 25,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '14',
    name: 'Cocktail Signature BA',
    description: 'Gin infuzat cu ierburi aromatice, tonic premium și felii de grepfrut roz.',
    price: 38,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '15',
    name: 'Espresso Double',
    description: 'Selecție de cafea boabe 100% Arabica, prăjită artizanal.',
    price: 12,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=400'
  }
];

// --- Components ---

const Logo = ({ className = "w-10 h-10", isScrolled = false }: { className?: string; isScrolled?: boolean }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    {/* Rama exterioară rotativă discretă */}
    <div className={`absolute inset-0 border-[0.5px] rounded-2xl rotate-45 transition-all duration-1000 ${isScrolled ? 'border-accent/40 scale-90' : 'border-white/20 scale-100'}`} />
    
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      className={`w-7 h-7 z-10 transition-all duration-700 ${isScrolled ? 'text-accent' : 'text-white'}`}
    >
      {/* Clopot de servire abstract (Cloche) */}
      <path d="M30 65C30 45 40 35 50 35C60 35 70 45 70 65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Baza farfuriei */}
      <path d="M25 65 H75" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M35 72 H65" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
      
      {/* Detaliul superior (mâner/bijuterie) */}
      <circle cx="50" cy="30" r="3" stroke="currentColor" strokeWidth="1.5" />
      
      {/* Elemente de strălucire */}
      <path d="M75 35L80 30" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="animate-pulse" />
      <path d="M20 40L25 45" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="animate-pulse delay-300" />
    </svg>

    {/* Particule de accent animate la scroll */}
    <div className={`absolute inset-0 transition-opacity duration-700 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute -top-1 -left-1 w-1 h-1 bg-accent rounded-full animate-ping" />
      <div className="absolute -bottom-1 -right-1 w-1 h-1 bg-accent rounded-full animate-ping delay-500" />
    </div>
  </div>
);

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number; onOpenCart: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Logo isScrolled={isScrolled} />
          <span className={`text-2xl font-serif tracking-[0.2em] font-medium ${isScrolled ? 'text-primary' : 'text-white'}`}>BON APPETIT</span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex gap-8 items-center font-medium tracking-wide text-sm`}>
          {['Menu', 'Rezervări', 'Despre', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace('ă', 'a').replace('â', 'a')}`} 
              className={`hover:text-accent transition-colors ${isScrolled ? 'text-primary' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:scale-110 transition-transform cursor-pointer"
          >
            <ShoppingBag className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-white'}`} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="text-primary" /> : <MenuIcon className={isScrolled ? 'text-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center gap-6 md:hidden"
          >
            {['Menu', 'Rezervări', 'Despre', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace('ă', 'a').replace('â', 'a')}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-primary"
              >
                {item}
              </a>
            ))}
            <button onClick={() => { onOpenCart(); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 text-accent font-bold">
              <ShoppingBag /> Coșul tău ({cartCount})
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920"
        alt="Restaurant Atmosphere"
        className="w-full h-full object-cover scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/50" />
    </div>

    <div className="relative z-10 text-center max-w-4xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h3 className="text-accent tracking-[0.4em] text-sm uppercase mb-6 font-medium">Experiență Culinară Rafinată</h3>
        <h1 className="text-white text-6xl md:text-8xl font-serif mb-8 leading-tight">Gustul care <br/> te cucerește</h1>
        <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Descoperă armonia gusturilor autentice într-o atmosferă primitoare și elegantă. Bon Appetit transformă fiecare masă într-o amintire prețioasă.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a href="#menu" className="bg-accent hover:bg-accent/90 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest transition-all shadow-lg hover:shadow-accent/40">
            VEZI MENIUL
          </a>
          <a href="#rezervari" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest transition-all">
            REZERVĂ O MASĂ
          </a>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
      <div className="w-px h-12 bg-white/20" />
    </motion.div>
  </section>
);

const MenuSection = ({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) => {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('Appetizers');
  const categories: MenuItem['category'][] = ['Appetizers', 'Main Course', 'Desserts', 'Drinks'];

  return (
    <section id="menu" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent text-lg tracking-widest uppercase mb-4">Selecția Noastră</h2>
          <h3 className="text-5xl font-serif text-primary">Meniul Gourmet</h3>
          <div className="w-24 h-px bg-accent mx-auto mt-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-16 border-b border-gray-200">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`pb-4 text-[10px] md:text-sm tracking-widest uppercase font-medium transition-all relative cursor-pointer ${activeCategory === cat ? 'text-accent' : 'text-primary/50'}`}
            >
              {cat === 'Appetizers' ? 'Aperitive' : cat === 'Main Course' ? 'Fel Principal' : cat === 'Desserts' ? 'Deserturi' : 'Băuturi'}
              {activeCategory === cat && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-accent" />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {MENU_ITEMS.filter(item => item.category === activeCategory).map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-6 group items-start"
            >
              <div className="relative overflow-hidden rounded-lg w-24 h-24 shrink-0 shadow-lg">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow pt-2">
                <div className="flex justify-between items-baseline mb-2 border-b border-dotted border-gray-300">
                  <h4 className="text-xl font-serif text-primary group-hover:text-accent transition-colors">{item.name}</h4>
                  <span className="text-accent font-bold font-serif text-lg">{item.price} RON</span>
                </div>
                <p className="text-primary/60 text-sm font-light mb-4 line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => onAddToCart(item)}
                  className="text-[10px] tracking-widest font-bold text-primary/40 hover:text-accent uppercase flex items-center gap-1 transition-colors group/btn cursor-pointer"
                >
                  Adaugă în coș <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReservationSection = () => {
  return (
    <section id="rezervari" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550966841-3eeec4560738?auto=format&fit=crop&q=80&w=1920" 
          alt="Table settings" 
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-white p-12 md:p-16 rounded-3xl shadow-2xl border border-gray-100 ring-1 ring-black/5">
          <div className="text-center mb-12">
            <h3 className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Rezervă experiența</h3>
            <h4 className="text-4xl font-serif text-primary">Asigură-ți un loc la noi</h4>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-primary/50 font-bold ml-1">Data</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <input type="date" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-accent outline-none text-sm transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-primary/50 font-bold ml-1">Ora</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <select className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-accent outline-none text-sm appearance-none bg-white transition-colors">
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                  <option>22:00</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-primary/50 font-bold ml-1">Persoane</label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <select className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-accent outline-none text-sm appearance-none bg-white transition-colors">
                  <option>2 Persoane</option>
                  <option>4 Persoane</option>
                  <option>6 Persoane</option>
                  <option>Masa festivă</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-primary/50 font-bold ml-1">Telefon</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                <input type="tel" placeholder="0xxx xxx xxx" className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-accent outline-none text-sm transition-colors" />
              </div>
            </div>
            <button className="md:col-span-2 bg-primary hover:bg-primary/95 text-white py-5 rounded-xl text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-xl hover:shadow-primary/20 cursor-pointer">
              TRIMITE REZERVAREA
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cart: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void;
}) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100% ' }}
            animate={{ x: 0 }}
            exit={{ x: '100% ' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-paper z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-2xl font-serif text-primary">Comanda Ta</h3>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-primary">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                  <p className="text-primary/40 font-serif italic text-lg text-center">Coșul tău este gol</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-serif font-medium text-primary">{item.name}</h4>
                        <span className="text-accent font-bold font-serif">{item.price * item.quantity} RON</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white transition-all cursor-pointer text-primary"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-4 text-center text-primary">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white transition-all cursor-pointer text-primary"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-gray-100 bg-white space-y-6">
              <div className="flex justify-between items-center text-xl font-serif">
                <span className="text-primary">Total:</span>
                <span className="text-accent font-bold">{total} RON</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-accent hover:bg-accent/90 disabled:bg-gray-200 disabled:cursor-not-allowed text-white py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-lg shadow-accent/20 cursor-pointer"
              >
                FINALIZARE COMANDĂ
              </button>
              <p className="text-[10px] text-center text-primary/40 uppercase tracking-widest font-medium">Timp estimat livrare: 45-60 min</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = () => (
  <footer id="contact" className="bg-primary text-white py-24">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <Logo isScrolled={false} className="w-8 h-8" />
          <span className="text-2xl font-serif tracking-widest">BON APPETIT</span>
        </div>
        <p className="text-white/50 leading-relaxed font-light">
          Rafinament culinar în inima orașului. De peste 10 ani creăm experiențe gastronomice memorabile pentru clienții noștri.
        </p>
        <div className="flex gap-4">
          <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-accent transition-all duration-300">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-accent transition-all duration-300">
            <Facebook size={20} />
          </a>
        </div>
      </div>

      <div className="space-y-8">
        <h4 className="text-xl font-serif tracking-wide border-b border-white/10 pb-4">Contact și Locație</h4>
        <div className="space-y-4">
          <div className="flex gap-4 items-start text-white/60 group">
            <MapPin className="text-accent group-hover:scale-110 transition-transform" />
            <p>Strada Gastronomiei Nr. 24, <br/>București, România</p>
          </div>
          <div className="flex gap-4 items-start text-white/60 group">
            <Phone className="text-accent group-hover:scale-110 transition-transform" />
            <p>+40 7xx xxx xxx</p>
          </div>
          <div className="flex gap-4 items-start text-white/60 group">
            <Clock className="text-accent group-hover:scale-110 transition-transform" />
            <p>Luni - Duminică: 12:00 - 23:00</p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h4 className="text-xl font-serif tracking-wide border-b border-white/10 pb-4">Newsletter Gastronomic</h4>
        <p className="text-white/50 font-light">Abonează-te pentru a primi invitații la cine speciale și evenimente private.</p>
        <div className="relative">
          <input 
            type="email" 
            placeholder="Adresa de email" 
            className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-full text-sm outline-none focus:border-accent focus:bg-white/10 transition-all uppercase tracking-widest font-medium text-xs text-white"
          />
          <button className="absolute right-2 top-1.2 p-3 bg-accent text-white rounded-full hover:bg-accent/80 transition-all cursor-pointer">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-white/20 text-xs tracking-widest flex flex-col md:flex-row justify-between items-center gap-4">
      <p>© 2024 BON APPETIT RESTAURANT. TOATE DREPTURILE REZERVATE.</p>
      <div className="flex gap-8 text-[10px]">
        <a href="#" className="hover:text-white transition-colors">POLITICA DE CONFIDENȚIALITATE</a>
        <a href="#" className="hover:text-white transition-colors">COOKIE SETTINGS</a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  return (
    <div className="min-h-screen bg-paper overflow-x-hidden selection:bg-accent/30 selection:text-primary">
      <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        updateQuantity={updateQuantity} 
      />
      
      <main>
        <Hero />
        
        {/* About Teaser */}
        <section id="despre" className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-accent text-lg tracking-[0.3em] uppercase mb-2">Pasiunea noastră</h2>
            <h3 className="text-5xl font-serif text-primary leading-tight">Arta culinară <br/> ridicată la rang de maestru</h3>
            <p className="text-primary/60 leading-relaxed font-light text-lg italic">
              "Bucătăria noastră nu este doar despre rețete, ci despre emoții. Folosim doar ingrediente proaspete, de la producători locali, pentru a vă oferi cea mai bună experiență posibilă."
            </p>
            <div className="flex gap-8 items-center pt-4">
              <div className="flex flex-col">
                <span className="text-4xl font-serif text-accent font-bold">12+</span>
                <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">Chef-i Experti</span>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="flex flex-col">
                <span className="text-4xl font-serif text-accent font-bold">50+</span>
                <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">Vinuri Exclusive</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
              alt="Plating Food" 
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -inset-4 border-2 border-accent/20 rounded-3xl z-0" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent/10 rounded-full blur-3xl z-0" />
          </motion.div>
        </section>

        <MenuSection onAddToCart={addToCart} />
        
        {/* Testimonials */}
        <section className="py-24 bg-primary text-white overflow-hidden relative">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
             <Star className="text-accent w-12 h-12 mx-auto fill-accent" />
             <p className="text-3xl font-serif leading-relaxed italic opacity-90">
               "Cea mai bună experiență culinară pe care am avut-o în București. Atenția la detalii, servirea impecabilă și gustul divin al preparatelor fac din Bon Appetit un loc de referință."
             </p>
             <div className="space-y-1">
               <h5 className="text-accent uppercase tracking-widest text-xs font-bold font-sans">Andreea Popescu</h5>
               <p className="text-white/40 text-[10px] font-medium tracking-widest uppercase">Food critic & Blogger</p>
             </div>
          </div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-serif text-white/[0.02] select-none whitespace-nowrap pointer-events-none">
            EXCELLENCE EXCELLENCE EXCELLENCE
          </div>
        </section>

        <ReservationSection />
      </main>

      <Footer />
    </div>
  );
}
