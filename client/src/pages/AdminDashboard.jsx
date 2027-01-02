import { useState, useEffect, useCallback } from 'react';
import api from '../api/api';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import BookingsTable from '../components/BookingsTable';
import AvailabilityBlock from '../components/BlockForm';
import {
    Plus, Trash2, Calendar, Users, Clock, CalendarDays, BookOpen,
    Sparkles, LogOut, ChevronRight, ChevronDown, Briefcase, ShoppingBag,
    Repeat, Tag, Menu, X, ExternalLink, CheckCircle2
} from 'lucide-react';

const MediaCard = ({ image, alt, price, title, subtitle, onDelete, deleteLabel = 'Remove', fallbackIcon }) => {
    const [imgError, setImgError] = useState(false);
    const FallbackIcon = fallbackIcon;

    return (
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100/50">
                {image && !imgError ? (
                    <img
                        src={image}
                        alt={alt}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-300">
                        <FallbackIcon size={40} />
                    </div>
                )}
                <div className="absolute top-3 right-3 px-3.5 py-1 rounded-full bg-gray-900/80 backdrop-blur-md text-white font-bold text-xs shadow">
                    रू {price}
                </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <h4 className="font-serif font-bold text-gray-900 text-lg leading-snug mb-1">{title}</h4>
                {subtitle && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-4">{subtitle}</span>
                )}
                <button
                    onClick={onDelete}
                    className="mt-auto w-full py-2.5 px-4 rounded-full bg-rose-50 text-rose-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-rose-600 hover:text-white transition-all"
                >
                    <Trash2 size={15} /> {deleteLabel}
                </button>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [trainingSessions, setTrainingSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [services, setServices] = useState([]);
    const [products, setProducts] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [offers, setOffers] = useState([]);
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    const [newService, setNewService] = useState({ name: '', price: '', description: '', image: '' });
    const [newClass, setNewClass] = useState({ title: '', date: '', time: '', duration: 180, price: '', capacity: 5 });
    const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', category: '', image: '' });
    const [newProgram, setNewProgram] = useState({ title: '', price: '', description: '', image: '', duration: 180 });
    const [newOffer, setNewOffer] = useState({ title: '', discountPercent: '', appliesTo: '', startDate: '', endDate: '' });

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const results = await Promise.allSettled([
                api.get('/bookings'),
                api.get('/training-sessions'),
                api.get('/services'),
                api.get('/products'),
                api.get('/training-programs'),
                api.get('/training-offers')
            ]);

            const [bookingRes, trainingRes, serviceRes, productRes, programRes, offerRes] = results;

            if (bookingRes.status === 'fulfilled') setBookings(bookingRes.value.data);
            if (trainingRes.status === 'fulfilled') setTrainingSessions(trainingRes.value.data);
            if (serviceRes.status === 'fulfilled') setServices(serviceRes.value.data);
            if (productRes.status === 'fulfilled') setProducts(productRes.value.data);
            if (programRes.status === 'fulfilled') setPrograms(programRes.value.data);
            if (offerRes.status === 'fulfilled') setOffers(offerRes.value.data);

            const rejected = results.filter(r => r.status === 'rejected');
            if (rejected.length > 0) {
                const first = rejected[0].reason;
                if (first.response && first.response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/admin/login');
                    return;
                }
                console.error('Some admin data failed to load:', rejected.map(r => r.reason?.response?.status || r.reason?.message));
                toast.error(`Could not load ${rejected.length} of 6 data sets`);
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        if (!token) {
            navigate('/admin/login');
            return;
        }
        fetchData();
    }, [token, navigate, fetchData]);

    const handleCreateClass = async (e) => {
        e.preventDefault();
        try {
            const dateTime = new Date(`${newClass.date}T${newClass.time}`);
            await api.post('/training-sessions', { ...newClass, date: dateTime });
            toast.success('Academy class scheduled');
            fetchData();
            setNewClass({ title: '', date: '', time: '', duration: 180, price: '', capacity: 5 });
        } catch {
            toast.error('Failed to schedule class');
        }
    };

    const handleDeleteClass = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this class?')) return;
        try {
            await api.delete(`/training-sessions/${id}`);
            toast.success('Class removed');
            fetchData();
        } catch {
            toast.error('Failed to remove class');
        }
    };

    const handleCreateService = async (e) => {
        e.preventDefault();
        try {
            await api.post('/services', {
                ...newService,
                price: parseFloat(newService.price),
                image: newService.image.trim() || undefined
            });
            toast.success('New service added');
            fetchData();
            setNewService({ name: '', price: '', description: '', image: '' });
        } catch {
            toast.error('Failed to add service');
        }
    };

    const handleDeleteService = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;
        try {
            await api.delete(`/services/${id}`);
            toast.success('Service removed');
            fetchData();
        } catch {
            toast.error('Failed to delete service');
        }
    };

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', {
                ...newProduct,
                price: parseFloat(newProduct.price),
                image: newProduct.image.trim() || undefined,
                category: newProduct.category.trim() || 'General'
            });
            toast.success('Product added to shop');
            fetchData();
            setNewProduct({ name: '', price: '', description: '', category: '', image: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add product');
        }
    };

    const handleDeleteProduct = async (id) => {
        if (!window.confirm('Remove this product from the shop?')) return;
        try {
            await api.delete(`/products/${id}`);
            toast.success('Product removed');
            fetchData();
        } catch {
            toast.error('Failed to remove product');
        }
    };

    const handleCreateProgram = async (e) => {
        e.preventDefault();
        try {
            await api.post('/training-programs', {
                ...newProgram,
                price: parseFloat(newProgram.price),
                duration: parseInt(newProgram.duration) || 180,
                image: newProgram.image.trim() || undefined
            });
            toast.success('Year-round program added');
            fetchData();
            setNewProgram({ title: '', price: '', description: '', image: '', duration: 180 });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add program');
        }
    };

    const handleDeleteProgram = async (id) => {
        if (!window.confirm('Retire this year-round program?')) return;
        try {
            await api.delete(`/training-programs/${id}`);
            toast.success('Program retired');
            fetchData();
        } catch {
            toast.error('Failed to remove program');
        }
    };

    const handleCreateOffer = async (e) => {
        e.preventDefault();
        try {
            await api.post('/training-offers', {
                title: newOffer.title.trim(),
                discountPercent: parseFloat(newOffer.discountPercent),
                appliesTo: newOffer.appliesTo,
                startDate: new Date(newOffer.startDate).toISOString(),
                endDate: new Date(newOffer.endDate).toISOString()
            });
            toast.success('Special offer scheduled');
            fetchData();
            setNewOffer({ title: '', discountPercent: '', appliesTo: '', startDate: '', endDate: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create offer');
        }
    };

    const handleDeleteOffer = async (id) => {
        if (!window.confirm('Remove this special offer?')) return;
        try {
            await api.delete(`/training-offers/${id}`);
            toast.success('Offer removed');
            fetchData();
        } catch {
            toast.error('Failed to remove offer');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-amber-100 border-t-amber-600 rounded-full animate-spin" />
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Opening Admin Vault...</p>
                </div>
            </div>
        );
    }

    const pendingCount = bookings.filter(b => b.status === 'pending').length;
    const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;

    const tabs = [
        { id: 'bookings', label: 'Inquiries', icon: CalendarDays, badge: pendingCount || null },
        { id: 'availability', label: 'Schedule', icon: Clock },
        { id: 'classes', label: 'Academy', icon: BookOpen },
        { id: 'programs', label: 'Year-Round', icon: Repeat },
        { id: 'offers', label: 'Offers', icon: Tag },
        { id: 'services', label: 'Services', icon: Briefcase },
        { id: 'products', label: 'Products', icon: ShoppingBag },
    ];

    const stats = [
        { label: 'Pending Inquiries', value: pendingCount, icon: Clock, cls: 'bg-amber-50 text-amber-600' },
        { label: 'Confirmed Bookings', value: confirmedCount, icon: CheckCircle2, cls: 'bg-emerald-50 text-emerald-600' },
        { label: 'Upcoming Classes', value: trainingSessions.length, icon: BookOpen, cls: 'bg-sky-50 text-sky-600' },
        { label: 'Services & Products', value: services.length + products.length, icon: ShoppingBag, cls: 'bg-purple-50 text-purple-600' },
    ];

    const inputCls = "w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3 px-4 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400";
    const labelCls = "block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5";

    const selectTab = (id) => {
        setActiveTab(id);
        setSidebarOpen(false);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
            {/* Mobile Top Header */}
            <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-16 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl overflow-hidden shadow border border-amber-200/70">
                        <img src="/image.png" alt="Sims Makeup" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-serif font-bold text-gray-900 text-lg">
                        Sims <span className="text-amber-600 italic">Admin</span>
                    </span>
                </div>
                <button
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open menu"
                    className="p-2 rounded-xl text-gray-700 hover:bg-amber-50"
                >
                    <Menu size={24} />
                </button>
            </div>

            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-gray-950/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar Navigation */}
            <aside
                className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-100 p-6 flex flex-col transition-transform duration-300 ease-in-out shrink-0 ${
                    sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
                }`}
            >
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md border border-amber-200/60">
                            <img src="/image.png" alt="Sims Makeup" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h1 className="text-xl font-serif font-bold text-gray-900 leading-none">
                                Sims <span className="text-amber-600 italic">Makeup</span>
                            </h1>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Admin Control</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-grow space-y-1.5 overflow-y-auto custom-scrollbar">
                    {tabs.map((tab) => {
                        const active = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => selectTab(tab.id)}
                                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                                    active
                                        ? 'bg-amber-50 text-amber-700 border border-amber-200/70 shadow-sm'
                                        : 'text-gray-500 hover:bg-slate-50 hover:text-gray-800 border border-transparent'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <tab.icon size={18} className={active ? 'text-amber-600' : 'text-gray-400'} />
                                    <span>{tab.label}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {tab.badge && (
                                        <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-[10px] font-bold">
                                            {tab.badge}
                                        </span>
                                    )}
                                    {active && <ChevronRight size={15} className="text-amber-600" />}
                                </div>
                            </button>
                        );
                    })}
                </nav>

                <div className="mt-6 pt-5 border-t border-gray-100 space-y-1.5">
                    <Link
                        to="/"
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-500 hover:bg-slate-50 hover:text-gray-900 transition-all font-semibold text-sm"
                    >
                        <ExternalLink size={17} /> View Website
                    </Link>
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            navigate('/admin/login');
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-500 hover:bg-rose-50 hover:text-rose-600 transition-all font-semibold text-sm"
                    >
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-5 sm:p-8 lg:p-10 min-w-0">
                <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span className="text-[11px] font-bold text-amber-700 uppercase tracking-[0.2em] bg-amber-100/70 px-3 py-1 rounded-full">
                            Sima&apos;s Workspace
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mt-3">
                            {tabs.find(t => t.id === activeTab)?.label}{' '}
                            <span className="text-amber-600 italic">Management</span>
                        </h2>
                    </div>
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-gray-100 shadow-sm self-start sm:self-auto">
                        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                            <Calendar size={17} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Today</p>
                            <p className="text-sm font-bold text-gray-900 mt-1">
                                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                        </div>
                    </div>
                </header>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4"
                        >
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.cls}`}>
                                <stat.icon size={20} />
                            </div>
                            <div className="min-w-0">
                                <p className="text-2xl font-serif font-bold text-gray-900 leading-none">{stat.value}</p>
                                <p className="text-[11px] font-semibold text-gray-500 mt-1 truncate">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Active Panel */}
                <div className="animate-fade-in">
                    {activeTab === 'bookings' && <BookingsTable bookings={bookings} onUpdate={fetchData} />}

                    {activeTab === 'availability' && (
                        <div className="max-w-3xl">
                            <AvailabilityBlock onBlockAdded={fetchData} />
                        </div>
                    )}

                    {activeTab === 'classes' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2.5">
                                    <Plus className="text-amber-600" size={22} /> Schedule Academy Session
                                </h3>
                                <form onSubmit={handleCreateClass} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    <div>
                                        <label className={labelCls}>Session Program</label>
                                        <div className="relative">
                                            <select
                                                value={newClass.title}
                                                onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                                                className={`${inputCls} pr-10 appearance-none cursor-pointer`}
                                                required
                                            >
                                                <option value="">Choose Masterclass...</option>
                                                <option value="1-on-1 Self Mastery">1-on-1 Self Mastery</option>
                                                <option value="Aspiring MUA Intensive">Aspiring MUA Intensive</option>
                                                <option value="Pro Skill Refresher">Pro Skill Refresher</option>
                                            </select>
                                            <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelCls}>Session Date</label>
                                        <input type="date" value={newClass.date} onChange={(e) => setNewClass({ ...newClass, date: e.target.value })} className={inputCls} required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Starting Time</label>
                                        <input type="time" value={newClass.time} onChange={(e) => setNewClass({ ...newClass, time: e.target.value })} className={inputCls} required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Price (रू)</label>
                                        <input type="number" value={newClass.price} onChange={(e) => setNewClass({ ...newClass, price: e.target.value })} className={inputCls} placeholder="299" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Artist Capacity</label>
                                        <input type="number" value={newClass.capacity} onChange={(e) => setNewClass({ ...newClass, capacity: e.target.value })} className={inputCls} placeholder="5" required />
                                    </div>
                                    <div className="flex items-end">
                                        <button type="submit" className="premium-gradient text-white font-bold py-3 px-6 rounded-full w-full flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95">
                                            Schedule Class <Sparkles size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {trainingSessions.map(session => (
                                    <div key={session._id} className="bg-white border border-gray-100 rounded-2xl p-5 flex justify-between items-center gap-4 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex gap-4 items-center min-w-0">
                                            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                                <BookOpen size={21} />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-serif font-bold text-gray-900 text-lg truncate">{session.title}</h4>
                                                <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs font-semibold text-gray-500 mt-1">
                                                    <span className="flex items-center gap-1"><Calendar size={12} className="text-amber-500" /> {new Date(session.date).toLocaleDateString()}</span>
                                                    <span className="flex items-center gap-1"><Clock size={12} className="text-amber-500" /> {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    <span className="text-amber-700 font-bold">रू {session.price}</span>
                                                    <span className="flex items-center gap-1"><Users size={12} className="text-amber-500" /> {session.enrolled}/{session.capacity}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteClass(session._id)}
                                            className="w-9 h-9 rounded-xl bg-slate-50 text-gray-400 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all shrink-0"
                                            title="Cancel Class"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {trainingSessions.length === 0 && (
                                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <p className="text-gray-500 font-medium">No academy sessions currently scheduled.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'programs' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-1 flex items-center gap-2.5">
                                    <Plus className="text-emerald-600" size={22} /> Add Year-Round Program
                                </h3>
                                <p className="text-sm text-gray-500 mb-6">Always available — students pick their own date on the booking calendar.</p>
                                <form onSubmit={handleCreateProgram} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    <div>
                                        <label className={labelCls}>Program Title</label>
                                        <input type="text" value={newProgram.title} onChange={(e) => setNewProgram({ ...newProgram, title: e.target.value })} className={inputCls} placeholder="e.g. Bridal MUA Intensive" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Price (रू)</label>
                                        <input type="number" value={newProgram.price} onChange={(e) => setNewProgram({ ...newProgram, price: e.target.value })} className={inputCls} placeholder="350" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Session Length (min)</label>
                                        <input type="number" value={newProgram.duration} onChange={(e) => setNewProgram({ ...newProgram, duration: e.target.value })} className={inputCls} placeholder="180" required />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelCls}>Description</label>
                                        <textarea value={newProgram.description} onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })} className={`${inputCls} resize-none`} rows="3" placeholder="What does this program cover?" />
                                    </div>
                                    <div className="flex flex-col justify-between gap-4">
                                        <div>
                                            <label className={labelCls}>Image URL (Optional)</label>
                                            <input type="text" value={newProgram.image} onChange={(e) => setNewProgram({ ...newProgram, image: e.target.value })} className={inputCls} placeholder="https://..." />
                                        </div>
                                        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-full w-full flex items-center justify-center gap-2 shadow-md transition-all active:scale-95">
                                            Add Program <Sparkles size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {programs.map(program => (
                                    <div key={program._id} className="bg-white border border-gray-100 rounded-2xl p-5 flex justify-between items-center gap-4 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex gap-4 items-center min-w-0">
                                            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                                                <Repeat size={21} />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-serif font-bold text-gray-900 text-lg truncate">{program.title}</h4>
                                                <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs font-semibold text-gray-500 mt-1">
                                                    <span className="text-emerald-700 font-bold">रू {program.price}</span>
                                                    <span className="flex items-center gap-1"><Clock size={12} className="text-emerald-500" /> ~{Math.round((program.duration || 180) / 60)}h</span>
                                                    <span>All Year</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteProgram(program._id)}
                                            className="w-9 h-9 rounded-xl bg-slate-50 text-gray-400 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all shrink-0"
                                            title="Retire Program"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {programs.length === 0 && (
                                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <Repeat size={36} className="mx-auto text-gray-300 mb-3" />
                                    <p className="text-gray-500 font-medium">No year-round programs yet.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'offers' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-1 flex items-center gap-2.5">
                                    <Plus className="text-amber-600" size={22} /> Schedule Special Offer
                                </h3>
                                <p className="text-sm text-gray-500 mb-6">Automatically displays on the Training page between the start and end dates.</p>
                                <form onSubmit={handleCreateOffer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    <div>
                                        <label className={labelCls}>Offer Name</label>
                                        <input type="text" value={newOffer.title} onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })} className={inputCls} placeholder="e.g. Dashain Special" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Discount (%)</label>
                                        <input type="number" min="1" max="90" value={newOffer.discountPercent} onChange={(e) => setNewOffer({ ...newOffer, discountPercent: e.target.value })} className={inputCls} placeholder="20" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Applies To</label>
                                        <div className="relative">
                                            <select
                                                value={newOffer.appliesTo}
                                                onChange={(e) => setNewOffer({ ...newOffer, appliesTo: e.target.value })}
                                                className={`${inputCls} pr-10 appearance-none cursor-pointer`}
                                            >
                                                <option value="">All Training</option>
                                                {[...trainingSessions, ...programs].map((c, idx) => (
                                                    <option key={`${c.title}-${idx}`} value={c.title}>{c.title}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelCls}>Start Date</label>
                                        <input type="date" value={newOffer.startDate} onChange={(e) => setNewOffer({ ...newOffer, startDate: e.target.value })} className={inputCls} required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>End Date</label>
                                        <input type="date" value={newOffer.endDate} onChange={(e) => setNewOffer({ ...newOffer, endDate: e.target.value })} className={inputCls} required />
                                    </div>
                                    <div className="flex items-end">
                                        <button type="submit" className="premium-gradient text-white font-bold py-3 px-6 rounded-full w-full flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95">
                                            Launch Offer <Tag size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {offers.map(offer => {
                                    const now = new Date();
                                    const live = new Date(offer.startDate) <= now && new Date(offer.endDate) >= now;
                                    const expired = new Date(offer.endDate) < now;
                                    return (
                                        <div key={offer._id} className={`rounded-2xl p-5 flex justify-between items-center gap-4 border ${live ? 'bg-white border-emerald-200 shadow-sm' : 'bg-white/70 border-gray-200 opacity-80'}`}>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="text-amber-600 font-bold text-xl">{offer.discountPercent}%</span>
                                                    <h4 className="font-serif font-bold text-gray-900">{offer.title}</h4>
                                                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${live ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>
                                                        {live ? 'Live' : expired ? 'Expired' : 'Upcoming'}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-gray-500 mt-1.5">
                                                    {offer.appliesTo || 'All Training'} · {new Date(offer.startDate).toLocaleDateString()} → {new Date(offer.endDate).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteOffer(offer._id)}
                                                className="w-9 h-9 rounded-xl bg-slate-50 text-gray-400 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all shrink-0"
                                                title="Remove Offer"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                            {offers.length === 0 && (
                                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <Tag size={36} className="mx-auto text-gray-300 mb-3" />
                                    <p className="text-gray-500 font-medium">No special offers scheduled.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2.5">
                                    <Plus className="text-amber-600" size={22} /> Add Boutique Service
                                </h3>
                                <form onSubmit={handleCreateService} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className={labelCls}>Service Name</label>
                                        <input type="text" value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} className={inputCls} placeholder="e.g. Bridal Glam Package" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Price (रू)</label>
                                        <input type="number" value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} className={inputCls} placeholder="12000" required />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelCls}>Description</label>
                                        <textarea value={newService.description} onChange={(e) => setNewService({ ...newService, description: e.target.value })} className={`${inputCls} resize-none`} rows="3" placeholder="Describe the service experience..." required />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelCls}>Image URL (Optional)</label>
                                        <input type="text" value={newService.image} onChange={(e) => setNewService({ ...newService, image: e.target.value })} className={inputCls} placeholder="https://images.unsplash.com/..." />
                                    </div>
                                    <div className="md:col-span-2">
                                        <button type="submit" className="premium-gradient text-white font-bold py-3.5 px-10 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95">
                                            Add Service
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {services.map(service => (
                                    <MediaCard
                                        key={service._id}
                                        image={service.image}
                                        alt={service.name}
                                        price={service.price}
                                        title={service.name}
                                        onDelete={() => handleDeleteService(service._id)}
                                        deleteLabel="Delete Service"
                                        fallbackIcon={Sparkles}
                                    />
                                ))}
                                {services.length === 0 && (
                                    <div className="col-span-full text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                                        <p className="text-gray-500 font-medium">No services added yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-2.5">
                                    <Plus className="text-emerald-600" size={22} /> Add Product to Shop
                                </h3>
                                <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className={labelCls}>Product Name</label>
                                        <input type="text" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className={inputCls} placeholder="e.g. Pro Brush Set" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Price (रू)</label>
                                        <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className={inputCls} placeholder="2500" required />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Category (Optional)</label>
                                        <input type="text" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className={inputCls} placeholder="e.g. Brushes, Palettes" />
                                    </div>
                                    <div>
                                        <label className={labelCls}>Image URL (Optional)</label>
                                        <input type="text" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} className={inputCls} placeholder="https://..." />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelCls}>Description (Optional)</label>
                                        <textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className={`${inputCls} resize-none`} rows="3" placeholder="What's included?" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-10 rounded-full shadow-md transition-all active:scale-95 inline-flex items-center gap-2">
                                            <ShoppingBag size={17} /> Add to Shop
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map(product => (
                                    <MediaCard
                                        key={product._id}
                                        image={product.image}
                                        alt={product.name}
                                        price={product.price}
                                        title={product.name}
                                        subtitle={product.category}
                                        onDelete={() => handleDeleteProduct(product._id)}
                                        deleteLabel="Remove Product"
                                        fallbackIcon={ShoppingBag}
                                    />
                                ))}
                                {products.length === 0 && (
                                    <div className="col-span-full text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                                        <ShoppingBag size={36} className="mx-auto text-gray-300 mb-3" />
                                        <p className="text-gray-500 font-medium">No products in the shop yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
