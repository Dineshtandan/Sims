import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { Lock, Mail, Sparkles, ArrowLeft, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/users/login', {
                email,
                password
            });

            localStorage.setItem('token', res.data.token);
            toast.success('Access Granted, Sima');
            navigate('/admin');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Authentication failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50/80 via-slate-50 to-amber-50/40 relative overflow-hidden px-5 py-12">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-amber-200/30 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-amber-100/40 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-md w-full relative z-10 animate-fade-in">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-amber-700 transition-colors mb-6 group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-bold uppercase tracking-widest">Return to Website</span>
                </Link>

                <div className="bg-white rounded-3xl p-8 sm:p-11 border border-gray-100 shadow-2xl relative overflow-hidden">
                    <div className="h-1.5 w-full premium-gradient absolute top-0 left-0" />

                    <div className="text-center mb-9">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border border-amber-200/70 mx-auto mb-5 bg-amber-50">
                            <img src="/image.png" alt="Sims Makeup" className="w-full h-full object-cover" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2">
                            Admin <span className="text-amber-600 italic">Vault</span>
                        </h1>
                        <p className="text-sm text-gray-500">Sign in to manage bookings, services, and academy courses.</p>
                    </div>

                    <form className="space-y-5" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                Email Address
                            </label>
                            <div className="relative group">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400"
                                    placeholder="sima@website.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                Password
                            </label>
                            <div className="relative group">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3.5 pl-11 pr-12 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors p-1"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full premium-gradient text-white py-3.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-amber-200/70 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60 disabled:translate-y-0 mt-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Access Dashboard <Sparkles size={17} /></>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
