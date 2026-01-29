'use client';

import { useState } from 'react';
import Header from '@/components/header-simple';
import FooterSimple from '@/components/footer-simple';

// Gallery images from CANPAD NPO Educational Event
// FIXED: Removed 'public' from paths and ensured they start with '/'
const allImages = [
    { id: 1, src: '/Screenshot 2026-01-28 214751.png', alt: '' },
    { id: 2, src: '/Screenshot 2026-01-28 214713.png', alt: '' },
    { id: 4, src: '/Screenshot 2026-01-28 214702.png', alt: '' },
    { id: 5, src: '/Screenshot 2026-01-28 214834.png', alt: '' },
    { id: 7, src: '/Screenshot 2026-01-28 214856.png', alt: '' },
    { id: 9, src: '/Screenshot 2026-01-28 214931.png', alt: '' },
    { id: 11, src: '/Screenshot 2026-01-28 215000.png', alt: '' },
    { id: 12, src: '/Screenshot 2026-01-28 215010.png', alt: '' },
    { id: 13, src: '/Screenshot 2026-01-28 213838 - Copy - Copy.png', alt: '' },
    { id: 15, src: '/Screenshot 2026-01-28 215021.png', alt: '' },
    { id: 16, src: '/Screenshot 2026-01-28 215044.png', alt: '' },
    { id: 17, src: '/Screenshot 2026-01-28 215055.png', alt: '' },
    { id: 18, src: '/Screenshot 2026-01-28 214639 - Copy.png', alt: '' },
    { id: 19, src: '/Screenshot 2026-01-28 214650 - Copy.png', alt: '' },
    { id: 20, src: '/Screenshot 2026-01-28 214722.png', alt: '' },
    { id: 21, src: '/Screenshot 2026-01-28 214802.png', alt: '' },
    { id: 22, src: '/Screenshot 2026-01-28 214826.png', alt: '' },
    { id: 23, src: '/Screenshot 2026-01-28 214845.png', alt: '' },
    { id: 24, src: '/Screenshot 2026-01-28 214907.png', alt: '' },
    { id: 25, src: '/Screenshot 2026-01-28 215032.png', alt: '' },
    { id: 26, src: '/Screenshot 2026-01-28 215103.png', alt: '' },
    { id: 27, src: '/Screenshot 2026-01-28 215117.png', alt: '' },
];


export default function GalleryPage() {
    const [displayCount, setDisplayCount] = useState(9);

    const displayedImages = allImages.slice(0, displayCount);
    const hasMore = displayCount < allImages.length;

    const handleLoadMore = () => {
        setDisplayCount(prev => Math.min(prev + 6, allImages.length));
    };

    return (
        <main className="bg-gradient-to-b from-blue-50 via-white to-blue-50 min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="py-16 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        Event Gallery
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore memorable moments from our community events and celebrations.
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="max-w-7xl mx-auto px-6 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedImages.map((image) => (
                        <div
                            key={image.id}
                            className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                        >
                            {/* FIXED LOGIC: 
                               We check if image.src exists. 
                               We also use encodeURI because your filenames have spaces which can break URLs.
                            */}
                            {image.src ? (
                                <>
                                    <img
                                        src={encodeURI(image.src)}
                                        alt={image.alt}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            console.error('Failed to load image:', image.src);
                                            e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%23999" font-size="18"%3EImage unavailable%3C/text%3E%3C/svg%3E';
                                        }}
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <p className="text-white font-semibold">{image.alt}</p>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-100 to-blue-100">
                                    <div className="text-center p-8">
                                        <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-gray-600 font-medium">More photos coming soon</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                {hasMore && (
                    <div className="text-center mt-12">
                        <button
                            onClick={handleLoadMore}
                            className="bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium shadow-md hover:shadow-lg"
                        >
                            Load More
                        </button>
                    </div>
                )}
            </section>

            <FooterSimple />
        </main>
    );
}