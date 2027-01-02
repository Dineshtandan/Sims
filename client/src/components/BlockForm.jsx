import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import { CalendarClock, ShieldAlert, Sparkles, Clock, Info, Trash2 } from 'lucide-react';

const BlockForm = ({ onBlockAdded }) => {
    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
    const [blocks, setBlocks] = useState([]);

    const fetchBlocks = async () => {
        try {
            const res = await api.get('/availability/blocks');
            setBlocks(res.data);
        } catch (error) {
            console.error('Failed to load time blocks', error);
        }
    };

    useEffect(() => {
        fetchBlocks();
    }, []);

    const onSubmit = async (data) => {
        try {
            await api.post('/availability/block', data);
            toast.success('Time block secured');
            reset();
            fetchBlocks();
            onBlockAdded?.();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to reserve time');
            console.error(error);
        }
    };

    const removeBlock = async (id) => {
        if (!window.confirm('Remove this time block? Its slots will become bookable again.')) return;
        try {
            await api.delete(`/availability/blocks/${id}`);
            toast.success('Time block removed');
            fetchBlocks();
            onBlockAdded?.();
        } catch {
            toast.error('Failed to remove block');
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-lg relative overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                    <CalendarClock size={22} />
                </div>
                <div>
                    <h3 className="text-2xl font-serif font-bold text-gray-900 leading-tight">Block Availability</h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">Reserve private time slots</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">Start Date &amp; Time</label>
                        <div className="relative group/input">
                            <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-600 transition-colors" size={17} />
                            <input
                                type="datetime-local"
                                {...register('start', { required: true })}
                                className="w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-gray-900"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">End Date &amp; Time</label>
                        <div className="relative group/input">
                            <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-600 transition-colors" size={17} />
                            <input
                                type="datetime-local"
                                {...register('end', { required: true })}
                                className="w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-gray-900"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">Reservation Reason</label>
                    <div className="relative group/input">
                        <ShieldAlert className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-600 transition-colors" size={17} />
                        <input
                            type="text"
                            {...register('reason')}
                            className="w-full bg-slate-50/70 border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-gray-900 placeholder:text-gray-400"
                            placeholder="e.g. Masterclass, Private Event, Holiday"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full premium-gradient text-white py-3.5 px-6 rounded-full font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60"
                >
                    {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>Reserve Time Block <Sparkles size={17} /></>
                    )}
                </button>
            </form>

            {/* Existing Time Blocks */}
            <div className="mt-10 pt-8 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Scheduled Blocks</h4>
                {blocks.length > 0 ? (
                    <div className="space-y-3">
                        {blocks.map((block) => (
                            <div
                                key={block._id}
                                className="flex items-center justify-between gap-4 bg-slate-50 border border-gray-100 rounded-2xl px-5 py-4 hover:border-amber-200 transition-all"
                            >
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-gray-900 truncate">{block.reason || 'Unavailable'}</div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {new Date(block.start).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                        {' → '}
                                        {new Date(block.end).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeBlock(block._id)}
                                    className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-gray-400 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 flex items-center justify-center transition-all shrink-0"
                                    title="Remove block"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500 bg-slate-50 border border-dashed border-gray-200 rounded-2xl px-5 py-6 text-center">
                        No time blocks scheduled yet.
                    </p>
                )}
            </div>

            <div className="mt-6 flex items-start gap-3 text-gray-500 bg-amber-50/50 rounded-xl p-4 border border-amber-100">
                <Info size={16} className="mt-0.5 text-amber-600 shrink-0" />
                <p className="text-xs leading-relaxed">
                    Time blocks hide corresponding slots on the public booking calendar. Existing bookings remain intact, while new inquiries are blocked.
                </p>
            </div>
        </div>
    );
};

export default BlockForm;
