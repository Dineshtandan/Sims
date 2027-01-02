import { useState, useEffect, useRef, useCallback } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import BookingModal from '../components/BookingModal';
import api from '../api/api';
import toast from 'react-hot-toast';
import { Calendar as CalendarIcon, Users, Clock, Info, Repeat, X } from 'lucide-react';

const formatDuration = (minutes) => {
    const hrs = (minutes || 180) / 60;
    return Number.isInteger(hrs) ? `${hrs}h` : `${hrs.toFixed(1)}h`;
};

const Booking = () => {
    const [activeTab, setActiveTab] = useState('appointments');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [events, setEvents] = useState([]);
    const [classes, setClasses] = useState([]);
    const [view, setView] = useState('timeGridWeek');

    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedProgram, setSelectedProgram] = useState(null);
    const [prefilledServiceName, setPrefilledServiceName] = useState('');

    const calendarRef = useRef(null);

    useEffect(() => {
        const handleResize = () => {
            setView(window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek');
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleBookClass = useCallback((trainingSession) => {
        setSelectedSlot({
            date: new Date(trainingSession.date),
            startStr: new Date(trainingSession.date).toISOString()
        });
        setSelectedClass(trainingSession);
        setIsModalOpen(true);
    }, []);

    const fetchAvailability = useCallback(async () => {
        try {
            const res = await api.get('/bookings/availability');
            setEvents(res.data);

            const params = new URLSearchParams(window.location.search);
            const serviceName = params.get('service');
            if (serviceName) {
                setPrefilledServiceName(serviceName);
            }
        } catch (error) {
            console.error("Failed to fetch availability", error);
            toast.error("Could not load availability");
        }
    }, []);

    const fetchClasses = useCallback(async () => {
        try {
            const [classRes, programRes] = await Promise.all([
                api.get('/training-sessions'),
                api.get('/training-programs')
            ]);
            setClasses(classRes.data);

            const params = new URLSearchParams(window.location.search);
            const type = params.get('type');
            const id = params.get('id');

            if (type === 'class' || type === 'training') {
                setActiveTab('classes');
            }

            if (type === 'class' && id && classRes.data.length > 0) {
                const found = classRes.data.find(c => c._id === id);
                if (found) handleBookClass(found);
            }

            if (type === 'program' && id && programRes.data.length > 0) {
                const found = programRes.data.find(p => p._id === id);
                if (found) {
                    setSelectedProgram(found);
                    setActiveTab('appointments');
                }
            }
        } catch (error) {
            console.error("Failed to fetch classes", error);
        }
    }, [handleBookClass]);

    useEffect(() => {
        fetchAvailability();
        fetchClasses();
    }, [fetchAvailability, fetchClasses]);

    const handleDateClick = (arg) => {
        if (arg.date < new Date()) {
            toast.error("Cannot book past dates!");
            return;
        }
        setSelectedSlot(arg);
        setSelectedClass(null);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-slate-50 overflow-x-clip isolate">
            {/* Hero Header */}
            <section className="relative pt-20 pb-10 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-12 right-[-6rem] w-80 h-80 bg-amber-200/25 rounded-full blur-[110px] pointer-events-none" />
                <div className="absolute bottom-0 left-[-5rem] w-64 h-64 bg-amber-100/35 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-in">
                    <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                        Reservations
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-5 tracking-tight">
                        Book Your <span className="text-amber-600 italic">Experience</span>
                    </h1>
                    <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-6" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Secure your appointment on the live calendar or reserve a seat in an upcoming academy masterclass.
                    </p>
                </div>
            </section>

            <section className="pb-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tab Navigation */}
                    <div className="flex justify-center mb-10 animate-fade-in">
                        <div className="bg-white p-1.5 rounded-full shadow-md border border-gray-100 inline-flex gap-1">
                            <button
                                onClick={() => setActiveTab('appointments')}
                                className={`flex items-center px-6 sm:px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                                    activeTab === 'appointments'
                                        ? 'premium-gradient text-white shadow-md'
                                        : 'text-gray-600 hover:text-amber-700 hover:bg-amber-50/70'
                                }`}
                            >
                                <CalendarIcon size={16} className="mr-2" />
                                Appointments
                            </button>
                            <button
                                onClick={() => setActiveTab('classes')}
                                className={`flex items-center px-6 sm:px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                                    activeTab === 'classes'
                                        ? 'premium-gradient text-white shadow-md'
                                        : 'text-gray-600 hover:text-amber-700 hover:bg-amber-50/70'
                                }`}
                            >
                                <Users size={16} className="mr-2" />
                                Masterclasses
                            </button>
                        </div>
                    </div>

                    {/* Appointments Tab */}
                    {activeTab === 'appointments' && (
                        <div className="animate-fade-in">
                            {selectedProgram && (
                                <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                                    <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                                        <Repeat size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-gray-900">{selectedProgram.title} — choose your own date below.</p>
                                        <p className="text-xs text-emerald-800 font-medium mt-0.5">
                                            Year-round program · रू {selectedProgram.price} · confirmed after a quick review.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProgram(null)}
                                        className="text-emerald-700 hover:bg-emerald-100 p-2 rounded-full transition-colors shrink-0"
                                        title="Clear program"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            )}

                            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
                                <div className="p-5 sm:p-8 lg:p-10">
                                    <div className="flex flex-col md:flex-row justify-between items-center mb-7 gap-4">
                                        <div className="flex items-center text-amber-700 bg-amber-50 px-4 py-2 rounded-full border border-amber-200/70">
                                            <Info size={15} className="mr-2 shrink-0" />
                                            <span className="text-xs sm:text-sm font-semibold tracking-wide">Click any open time slot to request a booking</span>
                                        </div>
                                        <div className="flex items-center gap-5 text-xs font-medium text-gray-500">
                                            <div className="flex items-center">
                                                <span className="w-3 h-3 bg-gray-100 border border-gray-300 rounded-sm mr-2" />
                                                Unavailable
                                            </div>
                                            <div className="flex items-center">
                                                <span className="w-3 h-3 bg-amber-500 rounded-sm mr-2" />
                                                Booked / Pending
                                            </div>
                                        </div>
                                    </div>

                                    <div className="calendar-container overflow-x-auto">
                                        <FullCalendar
                                            ref={calendarRef}
                                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
                                            initialView={view}
                                            headerToolbar={{
                                                left: 'prev,next today',
                                                center: 'title',
                                                right: 'timeGridWeek,timeGridDay,listWeek'
                                            }}
                                            slotMinTime="09:00:00"
                                            slotMaxTime="18:00:00"
                                            allDaySlot={false}
                                            selectable={true}
                                            selectMirror={true}
                                            dayMaxEvents={true}
                                            weekends={true}
                                            events={events}
                                            dateClick={handleDateClick}
                                            height="auto"
                                            eventContent={(eventInfo) => (
                                                <div className="fc-event-main">
                                                    {eventInfo.event.title}
                                                </div>
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Classes Tab */}
                    {activeTab === 'classes' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
                            {classes.length === 0 ? (
                                <div className="col-span-full py-20 px-6 bg-white rounded-3xl border border-dashed border-amber-200 text-center shadow-sm">
                                    <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-5 text-amber-500">
                                        <Users size={30} />
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">No Upcoming Classes</h3>
                                    <p className="text-gray-500 max-w-md mx-auto">
                                        Check back later for new masterclass dates or request a private 1-on-1 appointment.
                                    </p>
                                </div>
                            ) : (
                                classes.map((session) => {
                                    const pct = Math.min(100, Math.round((session.enrolled / Math.max(1, session.capacity)) * 100));
                                    const isFull = session.enrolled >= session.capacity;
                                    return (
                                        <div
                                            key={session._id}
                                            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
                                        >
                                            <div className="h-2 premium-gradient" />
                                            <div className="p-8 flex flex-col flex-grow">
                                                <div className="flex justify-between items-start gap-4 mb-6">
                                                    <h3 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-amber-600 transition-colors leading-snug">
                                                        {session.title}
                                                    </h3>
                                                    <div className="premium-gradient text-white text-sm font-bold px-3.5 py-1.5 rounded-full shadow-sm shrink-0 whitespace-nowrap">
                                                        रू {session.price}
                                                    </div>
                                                </div>

                                                <div className="space-y-4 mb-8 flex-grow">
                                                    <div className="flex items-center text-gray-700 text-sm">
                                                        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                            <CalendarIcon size={16} />
                                                        </div>
                                                        <span className="font-medium">
                                                            {new Date(session.date).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' })}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-gray-700 text-sm">
                                                        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                            <Clock size={16} />
                                                        </div>
                                                        <span className="font-medium">
                                                            {new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({formatDuration(session.duration)})
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-gray-700">
                                                        <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                            <Users size={16} />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex justify-between mb-1.5">
                                                                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Seats Taken</span>
                                                                <span className={`text-[11px] font-bold ${isFull ? 'text-rose-600' : 'text-amber-700'}`}>
                                                                    {session.enrolled} / {session.capacity}
                                                                </span>
                                                            </div>
                                                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                                                <div
                                                                    className={`h-full rounded-full transition-all duration-700 ${isFull ? 'bg-rose-500' : 'premium-gradient'}`}
                                                                    style={{ width: `${pct}%` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => handleBookClass(session)}
                                                    disabled={isFull}
                                                    className={`w-full py-3.5 rounded-full font-bold transition-all duration-300 ${
                                                        isFull
                                                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                            : 'text-white shadow-md premium-gradient hover:shadow-xl hover:shadow-amber-200/70 hover:-translate-y-0.5 active:scale-95'
                                                    }`}
                                                >
                                                    {isFull ? 'Class Full' : 'Secure My Spot'}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    )}
                </div>
            </section>

            <BookingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedDate={selectedSlot}
                refetchEvents={fetchAvailability}
                prefilledService={selectedClass ? selectedClass.title : selectedProgram ? selectedProgram.title : prefilledServiceName}
                lockService={!!selectedClass || !!selectedProgram}
                selectedClass={selectedClass}
                selectedProgram={selectedProgram}
            />
        </div>
    );
};

export default Booking;
