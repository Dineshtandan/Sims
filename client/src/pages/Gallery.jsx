import { useState, useEffect, useCallback } from 'react';
import { Sparkles, Instagram, Maximize2, ArrowLeft, Image as ImageIcon, ChevronRight, ChevronLeft, X } from 'lucide-react';

const albums = [
    {
        name: 'Bridal',
        subtitle: 'Timeless silhouettes & radiant skin for your big day.',
        cover: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Bridal", title: "Timeless Bride" },
            { src: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Bridal", title: "Ivory Rose" },
            { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Bridal", title: "Pearl & Lace" }
        ]
    },
    {
        name: 'Editorial',
        subtitle: 'Camera-ready drama and high-fashion storytelling.',
        cover: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Editorial", title: "Cover Glam" },
            { src: "https://images.unsplash.com/photo-1583241744611-3fb34b077a8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Editorial", title: "Golden Hour" },
            { src: "https://images.unsplash.com/photo-1503236823255-94308829881f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Editorial", title: "Evening Story" }
        ]
    },
    {
        name: 'Fashion & Glam',
        subtitle: 'Soft-focus elegance and bold evening finishes.',
        cover: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Glam", title: "Minimal Muse" },
            { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Academy", title: "Studio Session" }
        ]
    },
    {
        name: 'Details',
        subtitle: 'Close-up textures, tools, and finishing touches.',
        cover: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Details", title: "Close-Up Craft" },
            { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", tag: "Details", title: "Studio Session" }
        ]
    }
];

const Gallery = () => {
    const [openAlbum, setOpenAlbum] = useState(null);
    const [lightboxIdx, setLightboxIdx] = useState(null);

    const closeLightbox = useCallback(() => setLightboxIdx(null), []);

    const showPrev = useCallback(() => {
        if (!openAlbum || lightboxIdx === null) return;
        setLightboxIdx((lightboxIdx - 1 + openAlbum.images.length) % openAlbum.images.length);
    }, [openAlbum, lightboxIdx]);

    const showNext = useCallback(() => {
        if (!openAlbum || lightboxIdx === null) return;
        setLightboxIdx((lightboxIdx + 1) % openAlbum.images.length);
    }, [openAlbum, lightboxIdx]);

    useEffect(() => {
        if (lightboxIdx === null) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPrev();
            if (e.key === 'ArrowRight') showNext();
        };
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [lightboxIdx, closeLightbox, showPrev, showNext]);

    // ---------- ALBUM VIEW ----------
    if (!openAlbum) {
        return (
            <div className="bg-slate-50 min-h-screen overflow-x-clip">
                {/* Hero Header */}
                <section className="relative pt-20 pb-14 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/25 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-100/30 rounded-full blur-[100px] pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center animate-fade-in">
                        <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                            Our Portfolio
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-5">
                            Artistry <span className="text-amber-600 italic">Gallery</span>
                        </h1>
                        <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-6" />
                        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Explore our curated albums of bridal beauty, editorial glamour, and studio craftsmanship.
                        </p>
                    </div>
                </section>

                {/* Albums Grid */}
                <section className="pb-20 relative z-10">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                            {albums.map((album) => (
                                <button
                                    key={album.name}
                                    onClick={() => setOpenAlbum(album)}
                                    className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 text-left w-full h-72 sm:h-80 bg-gray-900"
                                >
                                    <img
                                        src={album.cover}
                                        alt={album.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/35 to-transparent" />

                                    <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8 flex items-end justify-between gap-4">
                                        <div>
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-3 text-[10px] font-bold tracking-widest text-white uppercase bg-white/15 backdrop-blur-md rounded-full border border-white/25">
                                                <ImageIcon size={12} />
                                                {album.images.length} Looks
                                            </span>
                                            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                                                {album.name}
                                            </h3>
                                            <p className="text-gray-200 text-sm mt-1.5 line-clamp-1">
                                                {album.subtitle}
                                            </p>
                                        </div>
                                        <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-amber-600 group-hover:border-amber-600 transition-all duration-300 shrink-0">
                                            <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Instagram CTA */}
                <section className="py-20 bg-white border-t border-gray-100">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-6 text-amber-600">
                            <Instagram size={32} />
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-4">Follow the Journey</h2>
                        <p className="text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
                            Join our community on Instagram for daily inspiration, behind-the-scenes studio moments, and exclusive training tips.
                        </p>
                        <a
                            href="#"
                            className="inline-flex items-center gap-2.5 premium-gradient text-white font-bold py-3.5 px-9 rounded-full shadow-lg hover:shadow-xl hover:shadow-amber-200/70 transition-all hover:-translate-y-0.5 active:scale-95"
                        >
                            @SimsMakeupArtistry <Sparkles size={17} />
                        </a>
                    </div>
                </section>
            </div>
        );
    }

    const activeImage = lightboxIdx !== null ? openAlbum.images[lightboxIdx] : null;

    // ---------- ALBUM DETAIL VIEW ----------
    return (
        <div className="bg-slate-50 min-h-screen py-16 sm:py-20 overflow-x-clip">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 animate-fade-in">
                <button
                    onClick={() => { setOpenAlbum(null); setLightboxIdx(null); }}
                    className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 hover:text-amber-700 hover:border-amber-300 px-5 py-2.5 rounded-full shadow-sm transition-all mb-10 group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-bold uppercase tracking-widest">All Albums</span>
                </button>

                {/* Album Header */}
                <div className="text-center mb-14">
                    <div className="mb-4 inline-flex items-center px-4 py-1.5 rounded-full bg-amber-100/70 border border-amber-200/80 text-amber-700 text-xs font-bold tracking-[0.2em] uppercase">
                        <ImageIcon size={13} className="mr-2" />
                        {openAlbum.images.length} Looks
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
                        {openAlbum.name} <span className="text-amber-600 italic">Album</span>
                    </h1>
                    <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-5" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                        {openAlbum.subtitle} Tap any photo to view it full screen.
                    </p>
                </div>

                {/* Images Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {openAlbum.images.map((item, idx) => (
                        <button
                            key={`${openAlbum.name}-${idx}`}
                            type="button"
                            onClick={() => setLightboxIdx(idx)}
                            className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white text-left aspect-[4/5] w-full"
                        >
                            <img
                                src={item.src}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-900/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                                    <Maximize2 size={17} />
                                </div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <span className="inline-block px-3 py-1 mb-2 text-[10px] font-bold tracking-widest text-white uppercase bg-amber-600 rounded-full">
                                        {item.tag}
                                    </span>
                                    <h3 className="text-xl font-serif font-bold text-white">{item.title}</h3>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Full-Screen Lightbox (above Navbar z-[100]) */}
                {activeImage && (
                    <div
                        className="fixed inset-0 z-[150] bg-gray-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
                        onClick={closeLightbox}
                        role="dialog"
                        aria-modal="true"
                    >
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close lightbox"
                            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                        >
                            <X size={22} />
                        </button>

                        {openAlbum.images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); showPrev(); }}
                                    aria-label="Previous image"
                                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-amber-600 text-white flex items-center justify-center transition-colors z-10"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); showNext(); }}
                                    aria-label="Next image"
                                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-amber-600 text-white flex items-center justify-center transition-colors z-10"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </>
                        )}

                        <div className="relative max-w-4xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                            <img
                                src={activeImage.src}
                                alt={activeImage.title}
                                className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
                            />
                            <div className="w-full flex items-center justify-between mt-5 px-2 text-white">
                                <div>
                                    <span className="text-[11px] font-bold tracking-widest uppercase text-amber-400">
                                        {activeImage.tag}
                                    </span>
                                    <h3 className="text-xl font-serif font-bold">{activeImage.title}</h3>
                                </div>
                                <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
                                    {lightboxIdx + 1} / {openAlbum.images.length}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;
