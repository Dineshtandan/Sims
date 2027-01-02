import { useForm } from 'react-hook-form';
import { X, Calendar, ChevronDown, Sparkles } from 'lucide-react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useUser } from '../context/UserContext';
import { useEffect, useState } from 'react';

const BookingModal = ({ isOpen, onClose, selectedDate, refetchEvents, prefilledService = '', lockService = false, selectedClass = null, selectedProgram = null }) => {
    const { user } = useUser();
    const [services, setServices] = useState([]);
    const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            service: ''
        }
    });

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await api.get('/services');
                setServices(res.data);
                if (prefilledService) {
                    const found = res.data.find(s => s.name === prefilledService);
                    if (found) setValue('service', found._id);
                }
            } catch (error) {
                console.error("Failed to fetch services", error);
            }
        };
        fetchServices();
    }, [prefilledService, setValue]);

    useEffect(() => {
        if (user) {
            setValue('name', user.name);
            setValue('email', user.email);
        }
    }, [user, setValue]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    const isClassBooking = !!selectedClass;
    const isProgramBooking = !!selectedProgram;

    const onSubmit = async (data) => {
        try {
            const bookingDate = selectedDate.startStr || selectedDate.start || selectedDate.date || selectedDate;
            await api.post('/bookings', {
                name: data.name,
                email: data.email,
                phone: data.phone,
                notes: data.notes,
                type: isClassBooking ? 'class' : isProgramBooking ? 'program' : 'appointment',
                service: isClassBooking || isProgramBooking ? undefined : data.service,
                classSession: isClassBooking ? selectedClass._id : undefined,
                program: isProgramBooking ? selectedProgram._id : undefined,
                date: new Date(bookingDate).toISOString()
            });
            toast.success('Booking Request Sent! We will confirm shortly.');
            reset();
            onClose();
            refetchEvents();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit booking. Please try again.');
            console.error(error);
        }
    };

    if (!isOpen) return null;

    const dateToDisplay = selectedDate?.start || selectedDate?.date || selectedDate?.startStr || new Date();
    const formattedDate = new Date(dateToDisplay).toLocaleString([], {
        dateStyle: 'full',
        timeStyle: 'short'
    });

    const inputCls = "w-full bg-slate-50/70 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400";
    const labelCls = "block text-xs font-bold uppercase tracking-widest text-gray-600 mb-1.5";

    return (
        <div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-gray-950/65 backdrop-blur-sm p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div
                className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative border border-amber-100 custom-scrollbar"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gray-900 text-white px-7 py-6 relative overflow-hidden rounded-t-3xl">
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-amber-500/25 rounded-full blur-2xl pointer-events-none" />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close booking modal"
                        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                    >
                        <X size={18} />
                    </button>
                    <div className="relative z-10 pr-10">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 block mb-1">
                            Sims Makeup Studio
                        </span>
                        <h2 className="text-2xl font-serif font-bold">
                            {isClassBooking ? 'Reserve Your Class Seat' : isProgramBooking ? 'Book Your Session' : 'Request Booking'}
                        </h2>
                        <div className="inline-flex items-center gap-2 text-gray-300 text-xs mt-2.5 bg-white/10 px-3 py-1.5 rounded-full">
                            <Calendar size={13} className="text-amber-400 shrink-0" />
                            <span>
                                {isProgramBooking
                                    ? `${selectedProgram.title} · ${formattedDate}`
                                    : isClassBooking
                                        ? `${selectedClass.title} · ${new Date(selectedClass.date).toLocaleDateString()}`
                                        : formattedDate}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-7 space-y-5">
                    <div>
                        <label className={labelCls}>
                            {isClassBooking || isProgramBooking ? 'Selected Program' : 'Service'}
                        </label>
                        <div className="relative">
                            <select
                                {...register('service', { required: (isClassBooking || isProgramBooking) ? false : 'Please select a service' })}
                                disabled={lockService}
                                className={`${inputCls} pr-10 appearance-none ${lockService ? 'bg-gray-100 text-gray-600 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                {isClassBooking && <option value="">{selectedClass.title} (Masterclass Seat)</option>}
                                {isProgramBooking && <option value="">{selectedProgram.title} (Year-Round Program)</option>}
                                {!lockService && <option value="">Select a service...</option>}
                                {services.map(s => (
                                    <option key={s._id} value={s._id}>{s.name} — रू {s.price}</option>
                                ))}
                            </select>
                            {!lockService && (
                                <ChevronDown size={17} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                            )}
                        </div>
                        {errors.service && <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.service.message}</p>}
                    </div>

                    <div>
                        <label className={labelCls}>Full Name</label>
                        <input
                            type="text"
                            placeholder="Your full name"
                            {...register('name', { required: 'Name is required' })}
                            className={inputCls}
                        />
                        {errors.name && <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.name.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className={labelCls}>Email</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                {...register('email', { required: 'Email is required' })}
                                className={inputCls}
                            />
                            {errors.email && <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className={labelCls}>Phone</label>
                            <input
                                type="tel"
                                placeholder="+977 98..."
                                {...register('phone', { required: 'Phone is required' })}
                                className={inputCls}
                            />
                            {errors.phone && <p className="text-rose-600 text-xs font-medium mt-1.5">{errors.phone.message}</p>}
                        </div>
                    </div>

                    <div>
                        <label className={labelCls}>Notes <span className="text-gray-400 font-normal normal-case tracking-normal">(Optional)</span></label>
                        <textarea
                            {...register('notes')}
                            rows={3}
                            placeholder="Event details, preferred look, or special requests..."
                            className={`${inputCls} resize-none`}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full premium-gradient text-white font-bold py-3.5 px-6 rounded-full shadow-lg hover:shadow-xl hover:shadow-amber-200/70 transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:translate-y-0 flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                {isClassBooking ? 'Reserve My Seat' : 'Request Appointment'}
                                <Sparkles size={16} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookingModal;
