import { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, MessageCircle, Sparkles, Tag } from 'lucide-react';
import api from '../api/api';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/products');
                setProducts(res.data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Build a category list from the products themselves
    const categories = useMemo(() => {
        const cats = [...new Set(products.map(p => p.category || 'General'))];
        return ['All', ...cats];
    }, [products]);

    const visible = filter === 'All' ? products : products.filter(p => (p.category || 'General') === filter);

    const orderOnWhatsApp = (product) => {
        const message = `Hi! I'd like to order the *${product.name}* (रू${product.price}) from the Sims Makeup shop. Please let me know how to complete my order.`;
        const url = buildWhatsAppLink(product.whatsappNumber, message);
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-600"></div>
        </div>
    );

    return (
        <div className="py-24 min-h-screen relative overflow-hidden bg-slate-50">
            {/* Background accents */}
            <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-rose-100/30 rounded-full blur-[120px] -z-10"></div>
            <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-amber-100/20 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative animate-fade-in">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="mb-4 inline-flex items-center px-4 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold tracking-widest uppercase">
                        <ShoppingBag size={14} className="mr-2" />
                        The Boutique
                    </div>
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">Products & <span className="text-rose-600 italic">Favorites</span></h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Shop the tools and palettes I use with my clients. No online checkout — just tap <em>Order via WhatsApp</em> on any product and we'll arrange delivery or pickup together.
                    </p>
                </div>

                {/* Category Filters */}
                {categories.length > 1 && (
                    <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-in">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all ${filter === cat
                                    ? 'premium-gradient text-white shadow-lg shadow-rose-100 scale-105'
                                    : 'bg-white text-gray-500 border border-gray-100 hover:border-rose-200 hover:text-rose-600'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {/* Product Grid */}
                {visible.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {visible.map((product, index) => (
                            <div
                                key={product._id}
                                className="glass-card group flex flex-col overflow-hidden border-none hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                    />
                                    {product.category && product.category !== 'General' && (
                                        <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-gray-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                            {product.category}
                                        </span>
                                    )}
                                    <div className="absolute top-4 right-4 premium-gradient text-white font-black text-sm px-4 py-1.5 rounded-full shadow-lg">
                                        रू{product.price}
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors">{product.name}</h3>
                                    {product.description && (
                                        <p className="text-sm text-gray-500 leading-relaxed font-light mb-6 flex-grow">{product.description}</p>
                                    )}
                                    <button
                                        onClick={() => orderOnWhatsApp(product)}
                                        className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-2xl transition-all active:scale-95 shadow-lg hover:shadow-emerald-200"
                                    >
                                        <MessageCircle size={18} />
                                        Order via WhatsApp
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="col-span-full py-32 text-center glass-card">
                        <ShoppingBag size={48} className="mx-auto text-rose-200 mb-6" />
                        <p className="text-gray-400 text-xl font-light">Our product collection is on its way.</p>
                        <p className="text-gray-500 mt-2">In the meantime, feel free to message us on WhatsApp.</p>
                    </div>
                )}

                {/* How to order */}
                <div className="mt-24 text-center glass-card p-12 lg:p-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/2 h-full premium-gradient opacity-[0.03] -skew-x-12"></div>
                    <div className="relative z-10 max-w-xl mx-auto">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold tracking-widest uppercase mb-6">
                            <Tag size={14} className="mr-2" /> How To Order
                        </div>
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">No Online Checkout — <span className="text-emerald-600 italic">Just Message Us</span></h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            Tap the WhatsApp button on any product, tell us what you want, and we'll confirm availability, pricing, and whether you'd like it delivered to your door or picked up at the studio.
                        </p>
                        <a
                            href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I'd like to place an order for some products.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-10 rounded-2xl transition-all active:scale-95 shadow-xl shadow-emerald-100"
                        >
                            <MessageCircle size={18} />
                            Start a New Order
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
