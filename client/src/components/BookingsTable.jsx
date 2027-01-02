import { useState, useMemo } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { Check, X, Trash2, Calendar, Clock, User, ShoppingBag, Info, Phone, Mail, StickyNote } from 'lucide-react';

const BookingsTable = ({ bookings = [], onUpdate }) => {
    const [statusFilter, setStatusFilter] = useState('all');

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/bookings/${id}`, { status });
            toast.success(`Booking ${status}`);
            onUpdate?.();
        } catch {
            toast.error("Failed to update status");
        }
    };

    const deleteBooking = async (id) => {
        if (!window.confirm("Are you sure you want to delete this booking?")) return;
        try {
            await api.delete(`/bookings/${id}`);
            toast.success("Booking deleted");
            onUpdate?.();
        } catch {
            toast.error("Failed to delete booking");
        }
    };

    const labelFor = (booking) => {
        if (booking.type === 'class' && booking.classSession) return booking.classSession.title;
        if (booking.type === 'program' && booking.program) return booking.program.title;
        if (booking.service?.name) return booking.service.name;
        return 'Custom Appointment';
    };

    const typeBadge = (booking) => {
        if (booking.type === 'class') return { label: 'Class', cls: 'bg-amber-100 text-amber-800' };
        if (booking.type === 'program') return { label: 'Program', cls: 'bg-emerald-100 text-emerald-800' };
        return { label: 'Appointment', cls: 'bg-slate-100 text-slate-700' };
    };

    const statusBadge = (status) => {
        if (status === 'confirmed') return 'bg-emerald-100 text-emerald-700';
        if (status === 'pending') return 'bg-amber-100 text-amber-800';
        if (status === 'rejected') return 'bg-rose-100 text-rose-700';
        return 'bg-gray-100 text-gray-700';
    };

    const counts = useMemo(() => ({
        all: bookings.length,
        pending: bookings.filter(b => b.status === 'pending').length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        rejected: bookings.filter(b => b.status === 'rejected').length,
    }), [bookings]);

    const filtered = statusFilter === 'all'
        ? bookings
        : bookings.filter(b => b.status === statusFilter);

    if (bookings.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-amber-200 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4 text-amber-500">
                    <Info size={26} />
                </div>
                <p className="text-gray-700 font-semibold">No booking requests yet</p>
                <p className="text-sm text-gray-400 mt-1">New appointments and class inquiries will appear here.</p>
            </div>
        );
    }

    const filters = [
        { id: 'all', label: 'All' },
        { id: 'pending', label: 'Pending' },
        { id: 'confirmed', label: 'Confirmed' },
        { id: 'rejected', label: 'Rejected' },
    ];

    return (
        <div className="space-y-5">
            {/* Status Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
                {filters.map((f) => (
                    <button
                        key={f.id}
                        type="button"
                        onClick={() => setStatusFilter(f.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                            statusFilter === f.id
                                ? 'bg-gray-900 text-white shadow-sm'
                                : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-700'
                        }`}
                    >
                        {f.label}
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                            statusFilter === f.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-gray-500'
                        }`}>
                            {counts[f.id]}
                        </span>
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-14 bg-white rounded-3xl border border-gray-100">
                    <p className="text-gray-500 text-sm">No {statusFilter} bookings found.</p>
                </div>
            ) : (
                <>
                    {/* Mobile Card View */}
                    <div className="grid grid-cols-1 gap-4 md:hidden">
                        {filtered.map((booking) => {
                            const tb = typeBadge(booking);
                            return (
                                <div key={booking._id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="font-bold text-gray-900">{booking.name}</p>
                                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${tb.cls}`}>
                                                    {tb.label}
                                                </span>
                                                <span className="text-xs font-semibold text-gray-700">{labelFor(booking)}</span>
                                            </div>
                                        </div>
                                        <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full shrink-0 ${statusBadge(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-1.5 text-xs text-gray-600 bg-slate-50 rounded-xl p-3">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={13} className="text-amber-600 shrink-0" />
                                            <span>{new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                            <Clock size={13} className="text-amber-600 ml-2 shrink-0" />
                                            <span>{new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Mail size={13} className="text-gray-400 shrink-0" />
                                            <span className="truncate">{booking.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone size={13} className="text-gray-400 shrink-0" />
                                            <span>{booking.phone}</span>
                                        </div>
                                        {booking.notes && (
                                            <div className="flex items-start gap-2 pt-1 text-gray-500">
                                                <StickyNote size={13} className="text-gray-400 shrink-0 mt-0.5" />
                                                <span>{booking.notes}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-end gap-2 pt-1">
                                        {booking.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => updateStatus(booking._id, 'confirmed')}
                                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all"
                                                >
                                                    <Check size={14} /> Approve
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(booking._id, 'rejected')}
                                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 text-amber-700 text-xs font-bold hover:bg-amber-600 hover:text-white transition-all"
                                                >
                                                    <X size={14} /> Reject
                                                </button>
                                            </>
                                        )}
                                        <button
                                            onClick={() => deleteBooking(booking._id)}
                                            className="p-2 rounded-xl bg-slate-50 text-gray-500 hover:bg-rose-50 hover:text-rose-600 transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block overflow-x-auto custom-scrollbar rounded-3xl border border-gray-100 shadow-sm bg-white">
                        <table className="min-w-full divide-y divide-gray-100">
                            <thead>
                                <tr className="bg-slate-50/80">
                                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em]">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={13} /> Schedule
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em]">
                                        <div className="flex items-center gap-1.5">
                                            <User size={13} /> Client Details
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em]">
                                        <div className="flex items-center gap-1.5">
                                            <ShoppingBag size={13} /> Service
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em]">Status</th>
                                    <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em]">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filtered.map((booking) => {
                                    const tb = typeBadge(booking);
                                    return (
                                        <tr key={booking._id} className="hover:bg-amber-50/30 transition-colors">
                                            <td className="px-6 py-5 whitespace-nowrap">
                                                <div className="text-sm font-bold text-gray-900">
                                                    {new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </div>
                                                <div className="text-xs text-amber-700 font-medium flex items-center gap-1.5 mt-1">
                                                    <Clock size={12} />
                                                    {new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="text-sm font-bold text-gray-900 mb-1">{booking.name}</div>
                                                <div className="flex flex-col gap-0.5 text-xs text-gray-500">
                                                    <div className="flex items-center gap-1.5">
                                                        <Mail size={11} className="text-gray-400" /> {booking.email}
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <Phone size={11} className="text-gray-400" /> {booking.phone}
                                                    </div>
                                                    {booking.notes && (
                                                        <div className="flex items-start gap-1.5 text-gray-500 mt-1 max-w-xs">
                                                            <StickyNote size={11} className="text-amber-500 shrink-0 mt-0.5" />
                                                            <span className="line-clamp-2">{booking.notes}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1.5 ${tb.cls}`}>
                                                    {tb.label}
                                                </span>
                                                <div className="text-sm font-semibold text-gray-900">{labelFor(booking)}</div>
                                            </td>
                                            <td className="px-6 py-5 whitespace-nowrap">
                                                <span className={`inline-flex items-center px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${statusBadge(booking.status)}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full mr-2 bg-current ${booking.status === 'pending' ? 'animate-pulse' : 'opacity-70'}`} />
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 whitespace-nowrap text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    {booking.status === 'pending' && (
                                                        <>
                                                            <button
                                                                onClick={() => updateStatus(booking._id, 'confirmed')}
                                                                className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all active:scale-95"
                                                                title="Approve"
                                                            >
                                                                <Check size={17} />
                                                            </button>
                                                            <button
                                                                onClick={() => updateStatus(booking._id, 'rejected')}
                                                                className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all active:scale-95"
                                                                title="Reject"
                                                            >
                                                                <X size={17} />
                                                            </button>
                                                        </>
                                                    )}
                                                    <button
                                                        onClick={() => deleteBooking(booking._id)}
                                                        className="w-9 h-9 rounded-xl bg-slate-50 text-gray-500 flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-all active:scale-95"
                                                        title="Delete Permanently"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            <p className="text-xs font-semibold text-gray-400 px-1">
                Showing <span className="text-gray-700">{filtered.length}</span> of <span className="text-gray-700">{bookings.length}</span> total inquiries
            </p>
        </div>
    );
};

export default BookingsTable;
