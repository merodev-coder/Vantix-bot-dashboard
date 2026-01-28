import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Sparkles, Zap, Crown, Star, Check, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  period?: string;
  icon: React.ElementType;
  features: string[];
  color: string;
  glowColor: string;
  popular?: boolean;
}

const products: Product[] = [
  {
    id: 'basic',
    name: 'Basic Tier',
    description: 'Essential features for small communities',
    price: '$4.99',
    period: '/month',
    icon: Zap,
    features: ['100 custom commands', 'Basic moderation', 'Music playback', 'Email support'],
    color: 'from-blue-500 to-cyan-500',
    glowColor: 'rgba(59, 130, 246, 0.4)',
  },
  {
    id: 'pro',
    name: 'Pro Tier',
    description: 'Advanced tools for growing servers',
    price: '$9.99',
    period: '/month',
    icon: Crown,
    features: ['Unlimited commands', 'AI moderation', 'Premium music', 'Priority support', 'Analytics dashboard'],
    color: 'from-vantix-purple to-vantix-pink',
    glowColor: 'rgba(105, 65, 198, 0.5)',
    popular: true,
  },
  {
    id: 'elite',
    name: 'Elite Tier',
    description: 'Enterprise-grade for large communities',
    price: '$19.99',
    period: '/month',
    icon: Star,
    features: ['Everything in Pro', 'Custom branding', 'Dedicated server', 'API access', '24/7 phone support'],
    color: 'from-amber-500 to-orange-500',
    glowColor: 'rgba(245, 158, 11, 0.4)',
  },
];

const addons = [
  {
    id: 'extra-commands',
    name: 'Extra Commands Pack',
    description: '50 pre-built premium commands',
    price: '$2.99',
    icon: Sparkles,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'analytics-pro',
    name: 'Analytics Pro',
    description: 'Advanced server insights & reports',
    price: '$3.99',
    icon: Zap,
    color: 'from-rose-500 to-pink-500',
  },
  {
    id: 'music-plus',
    name: 'Music Plus',
    description: 'Hi-Fi audio & playlist sync',
    price: '$1.99',
    icon: Crown,
    color: 'from-violet-500 to-purple-500',
  },
];

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: 'transform 0.1s ease-out',
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className="absolute -inset-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        style={{ background: product.glowColor }}
      />

      <div
        className={`relative glass-card rounded-3xl p-6 h-full ${product.popular ? 'ring-2 ring-vantix-purple/50' : ''
          }`}
      >
        {product.popular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="px-4 py-1 rounded-full bg-gradient-to-r from-vantix-purple to-vantix-pink text-white text-xs font-semibold">
              Most Popular
            </span>
          </div>
        )}

        <div className="flex items-center gap-4 mb-4">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg`}
          >
            <product.icon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
            <p className="text-muted-foreground text-sm">{product.description}</p>
          </div>
        </div>

        <div className="mb-6">
          <span className="text-4xl font-bold text-foreground">{product.price}</span>
          {product.period && (
            <span className="text-muted-foreground">{product.period}</span>
          )}
        </div>

        <ul className="space-y-3 mb-6">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-green-400" />
              </div>
              <span className="text-muted-foreground text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative w-full group/btn"
        >
          <div className="absolute inset-0 rounded-xl conic-gradient-border animate-conic-spin opacity-0 group-hover/btn:opacity-100 transition-opacity" />
          <div
            className={`relative w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${product.popular
                ? 'bg-gradient-to-r from-vantix-purple to-vantix-pink text-white'
                : 'bg-white/10 text-foreground hover:bg-white/20'
              }`}
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}

interface AddonCardProps {
  addon: typeof addons[0];
}

function AddonCard({ addon }: AddonCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      className="glass-card rounded-2xl p-5 group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${addon.color} flex items-center justify-center`}
        >
          <addon.icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold text-foreground">{addon.price}</span>
      </div>

      <h4 className="text-lg font-semibold text-foreground mb-1">{addon.name}</h4>
      <p className="text-muted-foreground text-sm mb-4">{addon.description}</p>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-foreground font-medium text-sm transition-colors"
      >
        Add to Cart
      </motion.button>
    </motion.div>
  );
}

export default function Shop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.shop-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-8">
      <div className="shop-item">
        <h1 className="text-3xl font-bold text-foreground mb-2">Vantix Shop</h1>
        <p className="text-muted-foreground">Upgrade your bot with premium features and add-ons.</p>
      </div>

      <div className="shop-item">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-vantix-purple" />
          <h2 className="text-xl font-semibold text-foreground">Premium Tiers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="shop-item">
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-5 h-5 text-vantix-pink" />
          <h2 className="text-xl font-semibold text-foreground">Bot Add-ons</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addons.map((addon) => (
            <AddonCard key={addon.id} addon={addon} />
          ))}
        </div>
      </div>

      <motion.div
        className="shop-item glass-card rounded-2xl p-6"
        whileHover={{ scale: 1.01 }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-1">Need a custom solution?</h3>
            <p className="text-muted-foreground text-sm">Contact us for enterprise pricing and custom features.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-vantix-purple to-vantix-pink text-white font-semibold whitespace-nowrap"
          >
            Contact Sales
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
