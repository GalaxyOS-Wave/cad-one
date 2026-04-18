export const BookmarkApp = {
    render(os) {
        const items = [
            {
                title: 'Sur Sadhana ',
                price: '₹499',
                desc: 'Master the art of synthesis and texture creation with our comprehensive guide.',
                type: 'Guide',
                amazonUrl: 'https://www.amazon.in/dp/B07P7J9Y1V', // Placeholder Amazon Link
                image: 'https://picsum.photos/seed/sound/400/600',
                isBestSeller: true
            },
            {
                title: 'The Modern Producer',
                price: '₹299',
                desc: 'An essential e-book detailing the business of music in the 21st century.',
                type: 'E-Book',
                amazonUrl: 'https://www.amazon.in/dp/B00X4764B2', // Placeholder Amazon Link
                image: 'https://picsum.photos/seed/book/400/600',
                isBestSeller: false
            },
            {
                title: 'Mixing Secrets',
                price: '₹599',
                desc: 'Unlock professional-grade mixes with these industry standard techniques.',
                type: 'Guide',
                amazonUrl: 'https://www.amazon.in/dp/0240815807', // Placeholder Amazon Link
                image: 'https://picsum.photos/seed/mix/400/600',
                isBestSeller: false
            }
        ];

        return `
            <div class="space-y-12">
                <!-- Header -->
                <div class="max-w-3xl space-y-4">
                    <h2 class="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
                        The <span class="text-indigo-500">Bookmark</span>
                    </h2>
                    <p class="text-slate-500 text-base md:text-lg leading-relaxed">
                        Curated collection of professional guides and e-books for the digital age.
                    </p>
                </div>

                <!-- Books Grid -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    ${items.map((item, idx) => `
                        <div class="relative bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col space-y-6 hover:bg-white hover:shadow-xl transition-all duration-500 group shadow-sm overflow-hidden"
                            style="animation-delay: ${idx * 0.1}s">
                            
                            ${item.isBestSeller ? `
                                <div class="absolute top-0 right-0">
                                    <div class="bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest px-8 py-1 rotate-45 translate-x-4 translate-y-3 shadow-lg">
                                        Best Seller
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Cover Image -->
                            <div class="aspect-[2/3] w-full bg-slate-200 rounded-2xl overflow-hidden shadow-inner relative group-hover:scale-[1.02] transition-transform duration-500">
                                <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer">
                                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                <div class="absolute top-4 left-4">
                                     <span class="text-[10px] font-black bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-slate-900 uppercase tracking-widest border border-white/20">
                                        ${item.type}
                                    </span>
                                </div>
                            </div>

                            <!-- Info -->
                            <div class="space-y-3">
                                <h4 class="text-xl font-black text-slate-900 uppercase tracking-tight">${item.title}</h4>
                                <div class="flex items-center gap-2">
                                    <span class="text-2xl font-black text-indigo-500">${item.price}</span>
                                    <span class="text-slate-400 text-xs font-medium decoration-slate-300">Hardcover / Digital</span>
                                </div>
                                <p class="text-slate-500 text-xs leading-relaxed h-12 overflow-hidden">${item.desc}</p>
                            </div>

                            <!-- CTA Button -->
                            <div class="pt-4 mt-auto">
                                <button onclick="window.open('${item.amazonUrl}', '_blank')" 
                                    class="w-full py-4 bg-slate-900 text-white hover:bg-indigo-600 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95 flex items-center justify-center space-x-2">
                                    <span>BUY NOW</span>
                                    <i data-lucide="shopping-cart" class="w-3 h-3"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Access Flow Info (Styled similar to Pricing) -->
                <div class="grid md:grid-cols-3 gap-8 pt-8">
                    ${[
                        { icon: 'book-open', title: 'Curated Content', desc: 'Hand-picked literature verified by industry experts.' },
                        { icon: 'truck', title: 'Global Delivery', desc: 'Secure shipping via Amazon logistics networks.' },
                        { icon: 'smartphone', title: 'E-Readers Ready', desc: 'Instant digital access available on Kindle & Mobile.' }
                    ].map(item => `
                        <div class="flex items-start space-x-4">
                            <div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-indigo-500 flex-shrink-0">
                                <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                            </div>
                            <div class="space-y-1">
                                <h5 class="font-bold text-slate-900 text-sm">${item.title}</h5>
                                <p class="text-slate-500 text-xs leading-relaxed">${item.desc}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
};