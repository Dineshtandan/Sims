import { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, MessageCircle, Tag, Sparkles, Truck } from 'lucide-react';
import api from '../api/api';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const ProductCard = ({ product, onOrder }) => {
    const [imgError, setImgError] = useState(false);

    return (
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group">
            <div className="aspect-[4/3] overflow-hidden relative bg-gradient-to-br from-amber-50 to-amber-100/50">
                {product.image && !imgError ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-300">
                        <ShoppingBag size={44} />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {product.category && product.category !== 'General' && (
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-gray-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                        {product.category}
                    </span>
                )}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-gray-900 font-bold text-sm px-3.5 py-1.5 rounded-full shadow-md border border-amber-100">
                    रू {product.price}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors leading-snug">
                    {product.name}
                </h3>
                {product.description && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                        {product.description}
                    </p>
                )}
                <button
                    onClick={() => onOrder(product)}
                    className="mt-auto w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-full transition-all active:scale-95 shadow-md hover:shadow-lg hover:shadow-emerald-200/70"
                >
                    <MessageCircle size={18} />
                    Order via WhatsApp
                </button>
            </div>
        </div>
    );
};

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

    const steps = [
        {
            icon: Sparkles,
            step: '01',
            title: 'Pick Your Favorites',
            desc: 'Browse the exact brushes, palettes, and beauty staples used in our studio.'
        },
        {
            icon: MessageCircle,
            step: '02',
            title: 'Message on WhatsApp',
            desc: 'Tap "Order via WhatsApp" on any item — no checkout or account needed.'
        },
        {
            icon: Truck,
            step: '03',
            title: 'Delivery or Pickup',
            desc: 'We confirm availability and arrange local delivery or easy studio pickup.'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 overflow-x-clip">
            {/* Hero Header */}
            <section className="relative pt-20 pb-12 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-amber-200/25 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-100/30 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center animate-fade-in">
                    <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                        Curated Collection
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-5">
                        Products &amp; <span className="text-amber-600 italic">Favorites</span>
                    </h1>
                    <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-6" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Shop the tools and palettes used with our clients. No online checkout — just tap <em>Order via WhatsApp</em> and we&apos;ll arrange delivery or pickup together.
                    </p>
                </div>
            </section>

            {/* Filters + Grid */}
            <section className="pb-20 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {!loading && categories.length > 1 && (
                        <div className="flex flex-wrap justify-center gap-2.5 mb-12 animate-fade-in">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all ${
                                        filter === cat
                                            ? 'premium-gradient text-white shadow-md shadow-amber-200/70'
                                            : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-700'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm animate-pulse">
                                    <div className="aspect-[4/3] bg-gray-200" />
                                    <div className="p-6 space-y-3">
                                        <div className="h-6 w-2/3 bg-gray-200 rounded-lg" />
                                        <div className="h-4 w-full bg-gray-100 rounded" />
                                        <div className="h-11 w-full bg-gray-200 rounded-full mt-4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : visible.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
                            {visible.map((product) => (
                                <ProductCard key={product._id} product={product} onOrder={orderOnWhatsApp} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 px-6 text-center bg-white rounded-3xl border border-dashed border-amber-200 shadow-sm">
                            <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-5 text-amber-500">
                                <ShoppingBag size={30} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Collection Coming Soon</h3>
                            <p className="text-gray-500 max-w-md mx-auto mb-7">
                                Our curated products are being added shortly. Message us on WhatsApp for recommendations in the meantime.
                            </p>
                            <a
                                href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I'd like to ask about makeup products.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-md transition-all"
                            >
                                <MessageCircle size={18} />
                                Ask on WhatsApp
                            </a>
                        </div>
                    )}
                </div>
            </section>

            {/* How To Order */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-bold tracking-[0.2em] uppercase mb-4">
                            <Tag size={13} className="mr-2" /> How To Order
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">
                            No Online Checkout — <span className="text-emerald-600 italic">Just Message Us</span>
                        </h2>
                        <div className="w-20 h-1 premium-gradient mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
                        {steps.map((item) => (
                            <div
                                key={item.step}
                                className="bg-slate-50 rounded-3xl p-8 border border-gray-100 relative text-center"
                            >
                                <span className="absolute top-5 right-6 font-serif font-bold text-3xl text-amber-200/80 select-none">
                                    {item.step}
                                </span>
                                <div className="w-14 h-14 rounded-2xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center mx-auto mb-5">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <a
                            href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I'd like to place an order for some products.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-10 rounded-full transition-all hover:-translate-y-0.5 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-emerald-200/70"
                        >
                            <MessageCircle size={19} />
                            Start a New Order
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Shop;
