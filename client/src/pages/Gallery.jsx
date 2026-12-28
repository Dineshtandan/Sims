import { useState } from 'react';
import { Sparkles, Camera, Instagram, Maximize2, ArrowLeft, Image as ImageIcon, ChevronRight } from 'lucide-react';

const albums = [
    {
        name: 'Bridal',
        cover: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Bridal", title: "Timeless Bride" },
            { src: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Bridal", title: "Ivory Rose" },
            { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Bridal", title: "Pearl & Lace" }
        ]
    },
    {
        name: 'Editorial',
        cover: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Editorial", title: "Cover Glam" },
            { src: "https://images.unsplash.com/photo-1583241744611-3fb34b077a8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Editorial", title: "Golden Hour" },
            { src: "https://images.unsplash.com/photo-1503236823255-94308829881f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Editorial", title: "Evening Story" }
        ]
    },
    {
        name: 'Fashion & Glam',
        cover: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Glam", title: "Minimal Muse" },
            { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Academy", title: "Studio Session" }
        ]
    },
    {
        name: 'Details',
        cover: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        images: [
            { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Details", title: "Close-Up Craft" },
            { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", tag: "Details", title: "Studio Session" }
        ]
    }
];

const Gallery = () => {
    const [openAlbum, setOpenAlbum] = useState(null);
    const [lightbox, setLightbox] = useState(null);

    // ---------- ALBUM VIEW (clickable album cards) ----------
    if (!openAlbum) {
        return (
            <div className="bg-slate-50 min-h-screen py-32 relative overflow-hidden">
                {/* Background Accents */}
                <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-rose-100/30 rounded-full blur-[120px] -z-10"></div>
                <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amber-100/20 rounded-full blur-[100px] -z-10"></div>

                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative animate-fade-in">
                    <div className="text-center mb-16">
                        <div className="mb-4 inline-flex items-center px-4 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold tracking-widest uppercase">
                            <Camera size={14} className="mr-2" />
                            Visual Portfolio
                        </div>
                        <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">Artistry <span className="text-rose-600 italic">Gallery</span></h1>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                            Explore our curated albums of cinematic glamour and timeless elegance.
                        </p>
                    </div>

                    {/* Album Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {albums.map((album) => (
                            <button
                                key={album.name}
                                onClick={() => setOpenAlbum(album)}
                                className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 text-left w-full h-64 md:h-72 bg-white"
                            >
                                <img
                                    src={album.cover}
                                    alt={album.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/25 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-500"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-widest text-white uppercase bg-white/15 backdrop-blur-md rounded-full border border-white/20">
                                                <ImageIcon size={12} />
                                                {album.images.length} Looks
                                            </span>
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">{album.name}</h3>
                                    </div>
                                    <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-rose-600 group-hover:border-rose-600 transition-all duration-500 shrink-0">
                                        <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Instagram CTA */}
                    <div className="mt-24 glass-card p-12 text-center border-none shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 premium-gradient opacity-[0.05] rounded-bl-full group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="relative z-10">
                            <Instagram size={48} className="mx-auto text-rose-500 mb-6 group-hover:rotate-12 transition-transform" />
                            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Follow the Journey</h2>
                            <p className="text-gray-500 mb-10 max-w-xl mx-auto font-light">
                                Join our community on Instagram for daily inspiration, behind-the-scenes content, and exclusive training tips.
                            </p>
                            <a
                                href="#"
                                className="inline-flex items-center gap-3 premium-gradient text-white font-bold py-4 px-10 rounded-2xl shadow-xl hover:shadow-rose-100 transition-all active:scale-95"
                            >
                                @SimsMakeupArtistry <Sparkles size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ---------- ALBUM DETAIL VIEW (all images in this album) ----------
    return (
        <div className="bg-slate-50 min-h-screen py-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-rose-100/30 rounded-full blur-[120px] -z-10"></div>
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amber-100/20 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative animate-fade-in">
                {/* Back to albums */}
                <button
                    onClick={() => setOpenAlbum(null)}
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-rose-600 transition-colors mb-10 group"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-bold uppercase tracking-widest">All Albums</span>
                </button>

                {/* Album Header */}
                <div className="text-center mb-16">
                    <div className="mb-4 inline-flex items-center px-4 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold tracking-widest uppercase">
                        <ImageIcon size={14} className="mr-2" />
                        {openAlbum.images.length} Looks
                    </div>
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">{openAlbum.name} <span className="text-rose-600 italic">Album</span></h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Every look from the {openAlbum.name.toLowerCase()} collection.
                    </p>
                </div>

                {/* Album Images */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {openAlbum.images.map((item, idx) => (
                        <div
                            key={`${openAlbum.name}-${idx}`}
                            className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 bg-white break-inside-avoid"
                        >
                            <img
                                src={item.src}
                                alt={item.title}
                                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                                <div className="absolute top-4 right-4">
                                    <button
                                        onClick={() => setLightbox(item)}
                                        className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 hover:bg-white/40"
                                    >
                                        <Maximize2 size={18} />
                                    </button>
                                </div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <span className="inline-block px-3 py-1 mb-3 text-[10px] font-bold tracking-widest text-white uppercase bg-rose-600 rounded-full">
                                        {item.tag}
                                    </span>
                                    <h3 className="text-xl font-serif font-bold text-white uppercase tracking-tight">{item.title}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox */}
                {lightbox && (
                    <div
                        className="fixed inset-0 z-50 bg-gray-950/90 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in"
                        onClick={() => setLightbox(null)}
                    >
                        <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
                            <img
                                src={lightbox.src}
                                alt={lightbox.title}
                                className="w-full max-h-[80vh] object-contain rounded-3xl shadow-2xl"
                            />
                            <div className="flex items-center justify-between mt-4 text-white">
                                <div>
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-rose-400">{lightbox.tag}</span>
                                    <h3 className="text-lg font-serif font-bold">{lightbox.title}</h3>
                                </div>
                                <button
                                    onClick={() => setLightbox(null)}
                                    className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-sm font-bold transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;
