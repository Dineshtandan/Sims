import { useState, useEffect, useCallback } from 'react';
import api from '../api/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import BookingsTable from '../components/BookingsTable';
import AvailabilityBlock from '../components/BlockForm';
import { Plus, Trash, Calendar, Users, DollarSign, Clock, LayoutDashboard, CalendarDays, BookOpen, Sparkles, LogOut, ChevronRight, Briefcase, ShoppingBag, Repeat, Tag, Pencil } from 'lucide-react';

const AdminDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [trainingSessions, setTrainingSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings'); // 'bookings', 'availability', 'classes', 'services', 'products', 'programs', 'offers'
    const [services, setServices] = useState([]);
    const [products, setProducts] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [offers, setOffers] = useState([]);
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    // New Service Form State
    const [newService, setNewService] = useState({
        name: '',
        price: '',
        description: '',
        image: ''
    });

    // New Class Form State
    const [newClass, setNewClass] = useState({
        title: '',
        date: '',
        time: '',
        duration: 180,
        price: '',
        capacity: 5
    });

    // New Product Form State
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    // New Program (year-round) Form State
    const [newProgram, setNewProgram] = useState({
        title: '',
        price: '',
        description: '',
        image: '',
        duration: 180
    });

    // New Offer Form State
    const [newOffer, setNewOffer] = useState({
        title: '',
        discountPercent: '',
        appliesTo: '',
        startDate: '',
        endDate: ''
    });

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            // Fetch each collection independently so that ONE failing
            // endpoint (e.g. an older deployed backend missing /products)
            // can't wipe out the entire dashboard — the Inquiries list
            // and approval buttons must always stay usable.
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

            // Surface the first real error (auth failures still redirect)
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
    }, [token, navigate]);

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
            await api.post('/training-sessions', {
                ...newClass,
                date: dateTime
            });
            toast.success('Academy class scheduled');
            fetchData();
            setNewClass({ title: '', date: '', time: '', duration: 180, price: '', capacity: 5 });
        } catch (error) {
            toast.error('Failed to schedule class');
        }
    };

    const handleDeleteClass = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this class?')) return;
        try {
            await api.delete(`/training-sessions/${id}`);
            toast.success('Class removed');
            fetchData();
        } catch (error) {
            toast.error('Failed to remove class');
        }
    };

    const handleCreateService = async (e) => {
        e.preventDefault();
        try {
            const serviceData = {
                ...newService,
                price: parseFloat(newService.price),
                image: newService.image.trim() || undefined
            };
            await api.post('/services', serviceData);
            toast.success('New service curated');
            fetchData();
            setNewService({ name: '', price: '', description: '', image: '' });
        } catch (error) {
            toast.error('Failed to add service');
        }
    };

    const handleDeleteService = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;
        try {
            await api.delete(`/services/${id}`);
            toast.success('Service retired');
            fetchData();
        } catch (error) {
            toast.error('Failed to delete service');
        }
    };

    // ---------- Products ----------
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
        } catch (error) {
            toast.error('Failed to remove product');
        }
    };

    // ---------- Year-Round Programs ----------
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
        } catch (error) {
            toast.error('Failed to remove program');
        }
    };

    // ---------- Special Offers ----------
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
        } catch (error) {
            toast.error('Failed to remove offer');
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-rose-100 border-t-rose-600 rounded-full animate-spin"></div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Opening Vault...</p>
            </div>
        </div>
    );

    const tabs = [
        { id: 'bookings', label: 'Inquiries', icon: CalendarDays },
        { id: 'availability', label: 'Schedule', icon: Clock },
        { id: 'classes', label: 'Academy', icon: BookOpen },
        { id: 'programs', label: 'Year-Round', icon: Repeat },
        { id: 'offers', label: 'Offers', icon: Tag },
        { id: 'services', label: 'Boutique', icon: Briefcase },
        { id: 'products', label: 'Products', icon: ShoppingBag },
    ];

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col lg:flex-row">
            {/* Sidebar Navigation */}
            <aside className="w-full lg:w-80 bg-white border-r border-gray-100 p-8 flex flex-col relative z-20">
                <div className="flex items-center gap-3 mb-16">
                    <div className="w-10 h-10 rounded-xl premium-gradient flex items-center justify-center text-white shadow-lg">
                        <LayoutDashboard size={20} />
                    </div>
                    <div>
                        <h1 className="text-xl font-serif font-bold text-gray-900">Sarah <span className="text-rose-600 italic">Sims</span></h1>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Admin Control</p>
                    </div>
                </div>

                <nav className="flex-grow space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeTab === tab.id
                                    ? 'bg-rose-50 text-rose-600 shadow-sm'
                                    : 'text-gray-400 hover:bg-slate-50 hover:text-gray-600'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <tab.icon size={20} className={activeTab === tab.id ? 'text-rose-600' : 'group-hover:text-gray-600'} />
                                <span className="font-bold text-sm tracking-tight">{tab.label}</span>
                            </div>
                            {activeTab === tab.id && <ChevronRight size={16} />}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto pt-8 border-t border-gray-50">
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            navigate('/admin/login');
                        }}
                        className="w-full flex items-center gap-3 p-4 rounded-2xl text-gray-400 hover:bg-rose-50 hover:text-rose-600 transition-all group font-bold text-sm"
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-grow p-6 lg:p-12 relative z-10 overflow-y-auto max-h-screen custom-scrollbar">
                {/* Background Sparkles */}
                <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-rose-100/20 rounded-full blur-[120px] -z-10"></div>

                <header className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-100">Sarah's Workspace</span>
                            <h2 className="text-4xl font-serif font-bold text-gray-900 mt-4 capitalize">
                                {tabs.find(t => t.id === activeTab)?.label} <span className="text-rose-600 italic">Management</span>
                            </h2>
                        </div>
                        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-rose-600">
                                <Calendar size={18} />
                            </div>
                            <div className="pr-4">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Current Session</p>
                                <p className="text-sm font-bold text-gray-900">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="animate-fade-in">
                    {activeTab === 'bookings' && <BookingsTable bookings={bookings} onUpdate={fetchData} />}

                    {activeTab === 'availability' && (
                        <div className="max-w-4xl">
                            <AvailabilityBlock onBlockAdded={fetchData} />
                        </div>
                    )}

                    {activeTab === 'classes' && (
                        <div className="space-y-12">
                            {/* Create Class Section */}
                            <div className="glass-card p-10 border-none shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-40 h-40 premium-gradient opacity-[0.03] rounded-bl-full"></div>
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Plus className="text-rose-600" /> Schedule Academy Session
                                </h3>
                                <form onSubmit={handleCreateClass} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Session Program</label>
                                        <select
                                            value={newClass.title}
                                            onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium appearance-none cursor-pointer"
                                            required
                                        >
                                            <option value="">Choose Masterclass...</option>
                                            <option value="1-on-1 Self Mastery">1-on-1 Self Mastery</option>
                                            <option value="Aspiring MUA Intensive">Aspiring MUA Intensive</option>
                                            <option value="Pro Skill Refresher">Pro Skill Refresher</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Session Date</label>
                                        <input
                                            type="date"
                                            value={newClass.date}
                                            onChange={(e) => setNewClass({ ...newClass, date: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Starting Time</label>
                                        <input
                                            type="time"
                                            value={newClass.time}
                                            onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Investment ($)</label>
                                        <input
                                            type="number"
                                            value={newClass.price}
                                            onChange={(e) => setNewClass({ ...newClass, price: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="299"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Artist Capacity</label>
                                        <input
                                            type="number"
                                            value={newClass.capacity}
                                            onChange={(e) => setNewClass({ ...newClass, capacity: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="5"
                                            required
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <button type="submit" className="premium-gradient text-white font-bold py-4 px-8 rounded-2xl w-full flex items-center justify-center gap-2 shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                                            Schedule Class <Sparkles size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Classes List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {trainingSessions.map(session => (
                                    <div key={session._id} className="bg-white border border-gray-100 rounded-3xl p-6 flex justify-between items-center group hover:shadow-xl transition-all duration-500">
                                        <div className="flex gap-5 items-center">
                                            <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500">
                                                <BookOpen size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-gray-900 text-lg">{session.title}</h4>
                                                <div className="flex flex-wrap gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-2">
                                                    <span className="flex items-center gap-1.5"><Calendar size={12} className="text-rose-400" /> {new Date(session.date).toLocaleDateString()}</span>
                                                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-rose-400" /> {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    <span className="flex items-center gap-1.5 text-rose-600 font-black"><DollarSign size={12} /> {session.price}</span>
                                                    <span className="flex items-center gap-1.5"><Users size={12} className="text-rose-400" /> {session.enrolled} / {session.capacity}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteClass(session._id)}
                                            className="w-11 h-11 rounded-xl bg-slate-50 text-slate-300 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all group-hover:border group-hover:border-rose-100"
                                            title="Cancel Class"
                                        >
                                            <Trash size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {trainingSessions.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <p className="text-gray-400 font-medium">No academy sessions currently scheduled.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'programs' && (
                        <div className="space-y-12">
                            {/* Create Program Section */}
                            <div className="glass-card p-10 border-none shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-40 h-40 emerald-500/5 rounded-bl-full"></div>
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Plus className="text-emerald-600" /> Add Year-Round Program
                                </h3>
                                <p className="text-sm text-gray-400 -mt-6 mb-8">Always available — students pick their own date on the booking calendar. Admin still approves every request.</p>
                                <form onSubmit={handleCreateProgram} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Program Title</label>
                                        <input
                                            type="text"
                                            value={newProgram.title}
                                            onChange={(e) => setNewProgram({ ...newProgram, title: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="e.g. Bridal MUA Intensive"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Price ($)</label>
                                        <input
                                            type="number"
                                            value={newProgram.price}
                                            onChange={(e) => setNewProgram({ ...newProgram, price: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="350"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Session Length (min)</label>
                                        <input
                                            type="number"
                                            value={newProgram.duration}
                                            onChange={(e) => setNewProgram({ ...newProgram, duration: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="180"
                                            required
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Description</label>
                                        <textarea
                                            value={newProgram.description}
                                            onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium resize-none"
                                            rows="3"
                                            placeholder="What does this program cover?"
                                        ></textarea>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Image URL (Optional)</label>
                                        <input
                                            type="text"
                                            value={newProgram.image}
                                            onChange={(e) => setNewProgram({ ...newProgram, image: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-2xl w-full flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95">
                                            Add Program <Sparkles size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Programs List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {programs.map(program => (
                                    <div key={program._id} className="bg-white border border-gray-100 rounded-3xl p-6 flex justify-between items-center group hover:shadow-xl transition-all duration-500">
                                        <div className="flex gap-5 items-center">
                                            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                                                <Repeat size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-gray-900 text-lg">{program.title}</h4>
                                                <div className="flex flex-wrap gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-2">
                                                    <span className="flex items-center gap-1.5 text-emerald-600 font-black"><DollarSign size={12} /> {program.price}</span>
                                                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-emerald-400" /> ~{Math.round((program.duration || 180) / 60)}h session</span>
                                                    <span className="flex items-center gap-1.5"><Repeat size={12} className="text-emerald-400" /> All Year</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteProgram(program._id)}
                                            className="w-11 h-11 rounded-xl bg-slate-50 text-slate-300 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all"
                                            title="Retire Program"
                                        >
                                            <Trash size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            {programs.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <Repeat size={40} className="mx-auto text-gray-200 mb-4" />
                                    <p className="text-gray-400 font-medium">No year-round programs yet. Add one above.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'offers' && (
                        <div className="space-y-12">
                            {/* Create Offer Section */}
                            <div className="glass-card p-10 border-none shadow-2xl relative overflow-hidden group">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Plus className="text-rose-600" /> Schedule Special Offer
                                </h3>
                                <p className="text-sm text-gray-400 -mt-6 mb-8">E.g. festival or week-long promos. The offer only shows on the Training page between its start and end dates.</p>
                                <form onSubmit={handleCreateOffer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Offer Name</label>
                                        <input
                                            type="text"
                                            value={newOffer.title}
                                            onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="e.g. Diwali Special"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Discount (%)</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="90"
                                            value={newOffer.discountPercent}
                                            onChange={(e) => setNewOffer({ ...newOffer, discountPercent: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="20"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Applies To</label>
                                        <select
                                            value={newOffer.appliesTo}
                                            onChange={(e) => setNewOffer({ ...newOffer, appliesTo: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium appearance-none cursor-pointer"
                                        >
                                            <option value="">All Training</option>
                                            {[...trainingSessions, ...programs].map(c => (
                                                <option key={c.title} value={c.title}>{c.title}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Start Date</label>
                                        <input
                                            type="date"
                                            value={newOffer.startDate}
                                            onChange={(e) => setNewOffer({ ...newOffer, startDate: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">End Date</label>
                                        <input
                                            type="date"
                                            value={newOffer.endDate}
                                            onChange={(e) => setNewOffer({ ...newOffer, endDate: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            required
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <button type="submit" className="premium-gradient text-white font-bold py-4 px-8 rounded-2xl w-full flex items-center justify-center gap-2 shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                                            Launch Offer <Tag size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Offers List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {offers.map(offer => {
                                    const live = new Date(offer.startDate) <= new Date() && new Date(offer.endDate) >= new Date();
                                    return (
                                        <div key={offer._id} className={`rounded-3xl p-6 flex justify-between items-center transition-all duration-500 ${live ? 'bg-white border border-emerald-100 shadow-sm' : 'bg-slate-50 border border-gray-100 opacity-70'}`}>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-rose-600 font-black text-xl">{offer.discountPercent}%</span>
                                                    <h4 className="font-serif font-bold text-gray-900">{offer.title}</h4>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${live ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-500'}`}>
                                                        {live ? 'Live' : new Date(offer.endDate) < new Date() ? 'Expired' : 'Upcoming'}
                                                    </span>
                                                </div>
                                                <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-2">
                                                    {offer.appliesTo ? offer.appliesTo : 'All Training'} · {new Date(offer.startDate).toLocaleDateString()} → {new Date(offer.endDate).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteOffer(offer._id)}
                                                className="w-11 h-11 rounded-xl bg-slate-50 text-slate-300 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all"
                                                title="Remove Offer"
                                            >
                                                <Trash size={18} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                            {offers.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <Tag size={40} className="mx-auto text-gray-200 mb-4" />
                                    <p className="text-gray-400 font-medium">No special offers scheduled.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div className="space-y-12">
                            {/* Add Service Section */}
                            <div className="glass-card p-10 border-none shadow-2xl relative overflow-hidden">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Plus className="text-rose-600" /> Curate Boutique Service
                                </h3>
                                <form onSubmit={handleCreateService} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Internal Name</label>
                                        <input
                                            type="text"
                                            value={newService.name}
                                            onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="e.g. Cinematic Gala Glam"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Boutique Price ($)</label>
                                        <input
                                            type="number"
                                            value={newService.price}
                                            onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="120"
                                            required
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Luxe Description</label>
                                        <textarea
                                            value={newService.description}
                                            onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium resize-none"
                                            rows="3"
                                            placeholder="Describe the premium experience..."
                                            required
                                        ></textarea>
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Visual Asset URL (Optional)</label>
                                        <input
                                            type="text"
                                            value={newService.image}
                                            onChange={(e) => setNewService({ ...newService, image: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                            placeholder="https://images.unsplash.com/..."
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <button type="submit" className="premium-gradient text-white font-bold py-5 px-12 rounded-2xl shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                                            Curate Service
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Services Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {services.map(service => (
                                    <div key={service._id} className="bg-white border border-gray-100 rounded-[2.5rem] p-4 flex flex-col group hover:shadow-2xl transition-all duration-700">
                                        <div className="relative h-48 rounded-[2rem] overflow-hidden mb-6">
                                            <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                            <div className="absolute top-4 right-4 h-10 px-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white font-black text-sm">
                                                ${service.price}
                                            </div>
                                        </div>
                                        <div className="px-4 pb-4">
                                            <h4 className="font-serif font-bold text-gray-900 text-xl mb-6">{service.name}</h4>
                                            <button
                                                onClick={() => handleDeleteService(service._id)}
                                                className="w-full py-4 rounded-2xl bg-rose-50 text-rose-600 font-bold flex items-center justify-center gap-2 hover:bg-rose-600 hover:text-white transition-all duration-300"
                                            >
                                                <Trash size={18} /> Retire Service
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {services.length === 0 && (
                                    <div className="md:col-span-2 lg:col-span-3 text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                        <p className="text-gray-400 font-medium">No services currently curated.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <div className="space-y-12">
                            {/* Add Product Section */}
                            <div className="glass-card p-10 border-none shadow-2xl relative overflow-hidden">
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Plus className="text-emerald-600" /> Add Product to Shop
                                </h3>
                                <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Product Name</label>
                                        <input
                                            type="text"
                                            value={newProduct.name}
                                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="e.g. Pro Brush Set"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Price ($)</label>
                                        <input
                                            type="number"
                                            value={newProduct.price}
                                            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="45"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Category (Optional)</label>
                                        <input
                                            type="text"
                                            value={newProduct.category}
                                            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="e.g. Brushes, Palettes, Lash Kits"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Image URL (Optional)</label>
                                        <input
                                            type="text"
                                            value={newProduct.image}
                                            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium"
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Description (Optional)</label>
                                        <textarea
                                            value={newProduct.description}
                                            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                            className="w-full bg-slate-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium resize-none"
                                            rows="3"
                                            placeholder="What's included?"
                                        ></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-5 px-12 rounded-2xl shadow-xl hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-2">
                                            <ShoppingBag size={18} /> Add to Shop
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Products Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {products.map(product => (
                                    <div key={product._id} className="bg-white border border-gray-100 rounded-[2.5rem] p-4 flex flex-col group hover:shadow-2xl transition-all duration-700">
                                        <div className="relative h-48 rounded-[2rem] overflow-hidden mb-6">
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                                onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                                            <div className="absolute top-4 right-4 h-10 px-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white font-black text-sm">
                                                ${product.price}
                                            </div>
                                        </div>
                                        <div className="px-4 pb-4 flex flex-col flex-grow">
                                            <h4 className="font-serif font-bold text-gray-900 text-xl mb-2">{product.name}</h4>
                                            {product.category && (
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">{product.category}</span>
                                            )}
                                            <button
                                                onClick={() => handleDeleteProduct(product._id)}
                                                className="w-full py-4 rounded-2xl bg-rose-50 text-rose-600 font-bold flex items-center justify-center gap-2 hover:bg-rose-600 hover:text-white transition-all duration-300 mt-auto"
                                            >
                                                <Trash size={18} /> Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {products.length === 0 && (
                                    <div className="md:col-span-2 lg:col-span-3 text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                        <ShoppingBag size={40} className="mx-auto text-gray-200 mb-4" />
                                        <p className="text-gray-400 font-medium">No products in the shop yet. Add one above.</p>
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

