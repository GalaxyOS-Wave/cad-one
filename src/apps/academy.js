
import { db, handleFirestoreError, OperationType } from '../firebase.js';

export const ACADEMY_DATA = [
    {
        id: 'b1',
        title: 'Sur Sadhana - Batch 2026',
        subtitle: 'Unlocking the power of Indian Music Production',
        description: 'The most comprehensive music production batch for beginners and intermediate artists. Master the fundamentals, arrangement, and mixing.',
        level: 'Beginner to Advanced',
        duration: '6 Months',
        price: '₹2499',
        originalPrice: '₹4999',
        discount: '50% OFF',
        enrolledCount: '12.4k',
        rating: '4.9',
        instructor: 'Cadenx Collective',
        cover: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
        tags: ['Production', 'Mixing', 'Theory'],
        subjects: [
            {
                id: 's1',
                title: 'Phase 1: DAW & Theory',
                chapters: [
                    {
                        id: 'c1',
                        title: 'Introduction to Sound & DAWs',
                        videos: [
                            { id: 'v1', title: 'Welcome to Academy', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '10:00', isFree: true },
                            { id: 'v2', title: 'Setting up your Studio', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '25:00', isFree: false }
                        ],
                        notes: [{ title: 'Module 1 PDF', url: '/notes/intro_to_daws.txt' }],
                        tests: [{ title: 'Beginner Assessment', id: 't1' }]
                    },
                    {
                        id: 'c2',
                        title: 'Music Theory Fundamentals',
                        videos: [
                            { id: 'v3', title: 'Scales & Chords', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '45:00' }
                        ]
                    }
                ]
            },
            {
                id: 's2',
                title: 'Phase 2: Arrangement & Creative',
                chapters: [
                    {
                        id: 'c3',
                        title: 'Drum Programming Mastery',
                        videos: [
                            { id: 'v4', title: 'Rhythm Basics', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '30:00' }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'b2',
        title: 'Mixing Masterclass',
        subtitle: 'The Art of Pro Sound',
        description: 'Learn the secrets of industry-standard mixing. Vocals, drums, and full track processing.',
        level: 'Intermediate',
        duration: '3 Months',
        price: '₹1499',
        originalPrice: '₹2999',
        discount: '50% OFF',
        enrolledCount: '8.2k',
        rating: '4.8',
        instructor: 'Senior Engineers',
        cover: 'https://images.unsplash.com/photo-1559732781-af5e2987051e?q=80&w=2070&auto=format&fit=crop',
        tags: ['Mixing', 'Mastering'],
        subjects: []
    }
];

export const AcademyApp = {
    state: {
        view: 'dashboard', // dashboard, batch-details, study, explore
        selectedBatch: null,
        activeSubject: null,
        activeChapter: null,
        activeVideo: null,
        activeTab: 'videos', // videos, notes, tests
        showEnrollmentForm: null
    },

    render(os) {
        if (!os.user) {
            return this.renderAuthWall(os);
        }

        switch (this.state.view) {
            case 'batch-details': return this.renderBatchDetails(os);
            case 'study': return this.renderStudyCenter(os);
            case 'explore': return this.renderExplorePage(os);
            default: return this.renderDashboard(os);
        }
    },

    renderAuthWall(os) {
        return `
            <div class="max-w-2xl mx-auto text-center space-y-12 py-32 px-6">
                <div class="w-24 h-24 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto text-blue-600 shadow-inner">
                    <i data-lucide="lock" class="w-12 h-12"></i>
                </div>
                <div class="space-y-4">
                    <h2 class="text-4xl font-black text-slate-900 tracking-tight">Members Only</h2>
                    <p class="text-slate-500 text-lg max-w-md mx-auto">Sign in to access your learning portal, track progress, and join exclusive batches.</p>
                </div>
                <button onclick="os.handleLogin()" class="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center space-x-4 mx-auto">
                    <i data-lucide="log-in" class="w-5 h-5"></i>
                    <span>Continue with Google</span>
                </button>
            </div>
        `;
    },

    renderDashboard(os) {
        const purchasedIds = os.userData?.purchasedBatches || [];
        const myBatches = ACADEMY_DATA.filter(b => purchasedIds.includes(b.id));

        return `
            <div class="max-w-7xl mx-auto px-6 py-12 space-y-16">
                <!-- Welcome Header -->
                <div class="flex flex-col md:flex-row justify-between items-center gap-8 bg-gradient-to-br from-blue-600 to-blue-800 p-12 rounded-[48px] text-white shadow-2xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div class="space-y-4 relative z-10 text-center md:text-left">
                        <h2 class="text-4xl md:text-5xl font-black tracking-tight">Namaste, ${os.user.displayName.split(' ')[0]}!</h2>
                        <p class="text-blue-100 text-lg max-w-xl opacity-90">Your learning journey continues. You have ${myBatches.length} active batches.</p>
                        <div class="pt-4">
                            <button onclick="window.os.appMethods.academy.setView('explore')" class="px-8 py-3 bg-white text-blue-600 rounded-xl font-bold shadow-lg hover:bg-blue-50 transition-all">Explore New Batches</button>
                        </div>
                    </div>
                    <div class="hidden md:flex items-center gap-8 relative z-10">
                        <div class="text-center bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                            <p class="text-3xl font-black">12</p>
                            <p class="text-[10px] items-center text-blue-200 uppercase tracking-widest font-bold">Hours Learned</p>
                        </div>
                        <div class="text-center bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                            <p class="text-3xl font-black">84%</p>
                            <p class="text-[10px] text-blue-200 uppercase tracking-widest font-bold">Test Avg</p>
                        </div>
                    </div>
                </div>

                <!-- My Batches Section -->
                <div class="space-y-8">
                    <div class="flex items-center justify-between border-b border-slate-100 pb-6">
                        <h3 class="text-3xl font-black text-slate-900">My <span class="text-blue-600">Batches</span></h3>
                        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">${myBatches.length} Enrolled</p>
                    </div>

                    ${myBatches.length > 0 ? `
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            ${myBatches.map(batch => this.renderBatchCard(batch, true)).join('')}
                        </div>
                    ` : `
                        <div class="py-20 text-center space-y-6 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
                             <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto text-slate-300 shadow-sm">
                                <i data-lucide="book-open" class="w-10 h-10"></i>
                             </div>
                             <div class="space-y-2">
                                <h4 class="text-xl font-bold text-slate-900">No Batches Yet</h4>
                                <p class="text-slate-500">Explore our available batches to start learning.</p>
                             </div>
                             <button onclick="window.os.appMethods.academy.setView('explore')" class="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold">Go to Store</button>
                        </div>
                    `}
                </div>
            </div>
        `;
    },

    renderExplorePage(os) {
        const purchasedIds = os.userData?.purchasedBatches || [];
        const availableBatches = ACADEMY_DATA.filter(b => !purchasedIds.includes(b.id));

        return `
            <div class="max-w-7xl mx-auto px-6 py-12 space-y-16">
                <!-- Navigation -->
                <div class="flex items-center space-x-6">
                    <button onclick="window.os.appMethods.academy.setView('dashboard')" class="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                        <i data-lucide="arrow-left" class="w-6 h-6"></i>
                    </button>
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight">Academy <span class="text-blue-600">Store</span></h2>
                </div>

                <!-- Featured Section -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${availableBatches.map(batch => this.renderBatchCard(batch, false)).join('')}
                </div>
            </div>
        `;
    },

    renderBatchCard(batch, isEnrolled) {
        return `
            <div onclick="window.os.appMethods.academy.openBatchDetails('${batch.id}')" class="group bg-white border border-slate-200 rounded-[40px] overflow-hidden cursor-pointer hover:border-blue-500 hover:shadow-2xl transition-all duration-500 relative flex flex-col h-full">
                <!-- Badge -->
                <div class="absolute top-4 left-4 z-20">
                    <span class="bg-blue-600/90 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">${batch.level}</span>
                </div>
                
                <div class="aspect-video relative overflow-hidden flex-shrink-0">
                    <img src="${batch.cover}" alt="${batch.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                <div class="p-8 space-y-6 flex-1 flex flex-col">
                    <div class="space-y-4 flex-1">
                        <div class="space-y-2">
                             <h4 class="text-2xl font-black text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">${batch.title}</h4>
                             <p class="text-sm text-slate-500 line-clamp-2">${batch.subtitle}</p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            ${batch.tags?.map(t => `<span class="bg-slate-50 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-slate-100">${t}</span>`).join('')}
                        </div>
                    </div>

                    <div class="pt-6 border-t border-slate-50 flex items-center justify-between">
                        ${isEnrolled ? `
                            <button class="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                                <span>Continue Study</span>
                            </button>
                        ` : `
                            <div class="flex flex-col">
                                <div class="flex items-center space-x-2">
                                    <span class="text-2xl font-black text-slate-900">${batch.price}</span>
                                    <span class="text-sm text-slate-400 line-through">${batch.originalPrice}</span>
                                </div>
                                <p class="text-[10px] font-bold text-orange-600 uppercase tracking-widest">${batch.discount} Limited Offer</p>
                            </div>
                            <button class="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-100 transform group-hover:scale-105 transition-all">Enroll</button>
                        `}
                    </div>
                </div>
            </div>
        `;
    },

    renderBatchDetails(os) {
        const batch = this.state.selectedBatch;
        const isEnrolled = os.userData?.purchasedBatches?.includes(batch.id);

        return `
            <div class="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <button onclick="window.os.appMethods.academy.setView('dashboard')" class="flex items-center space-x-3 text-slate-400 hover:text-blue-600 transition-all font-bold text-sm mb-12 uppercase tracking-widest">
                    <i data-lucide="arrow-left" class="w-4 h-4"></i>
                    <span>Back to Dashboard</span>
                </button>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <!-- Detail Side -->
                    <div class="lg:col-span-12 xl:col-span-8 space-y-12">
                        <div class="space-y-8">
                             <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">${batch.title}</h1>
                             <p class="text-xl text-slate-500 leading-relaxed max-w-3xl">${batch.description}</p>
                        </div>

                        <!-- Stats Strip -->
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div class="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-1">
                                <i data-lucide="users" class="w-6 h-6 text-blue-600 mb-2"></i>
                                <p class="text-2xl font-black text-slate-900">${batch.enrolledCount}</p>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Students</p>
                            </div>
                            <div class="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-1">
                                <i data-lucide="calendar" class="w-6 h-6 text-blue-600 mb-2"></i>
                                <p class="text-2xl font-black text-slate-900">${batch.duration}</p>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validity</p>
                            </div>
                            <div class="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-1">
                                <i data-lucide="video" class="w-6 h-6 text-blue-600 mb-2"></i>
                                <p class="text-2xl font-black text-slate-900">45+</p>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lectures</p>
                            </div>
                            <div class="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-1">
                                <i data-lucide="star" class="w-6 h-6 text-blue-600 mb-2"></i>
                                <p class="text-2xl font-black text-slate-900">${batch.rating}</p>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg Rating</p>
                            </div>
                        </div>

                        <!-- Syllabus Preview -->
                        <div class="space-y-8">
                             <h4 class="text-3xl font-black text-slate-900 border-b border-slate-100 pb-4">Batch <span class="text-blue-600">Syllabus</span></h4>
                             <div class="space-y-4">
                                ${batch.subjects.map(s => `
                                    <div class="bg-white border border-slate-200 rounded-[32px] p-8 space-y-6">
                                        <div class="flex items-center justify-between">
                                            <h5 class="text-xl font-bold text-slate-900">${s.title}</h5>
                                            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">${s.chapters.length} Chapters</span>
                                        </div>
                                        <div class="space-y-2">
                                            ${s.chapters.map(c => `
                                                <div class="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-50 text-slate-600">
                                                    <i data-lucide="check-circle" class="w-4 h-4 text-emerald-500"></i>
                                                    <span class="text-sm font-bold flex-1">${c.title}</span>
                                                    <span class="text-[10px] font-bold uppercase tracking-widest text-slate-400">${c.videos?.length || 0} Lectures</span>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                `).join('')}
                             </div>
                        </div>
                    </div>

                    <!-- Buy Side -->
                    <div class="lg:col-span-12 xl:col-span-4">
                        <div class="sticky top-12 space-y-8">
                            <div class="bg-white rounded-[48px] border border-slate-200 shadow-2xl p-10 space-y-8 overflow-hidden relative">
                                <div class="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                                
                                <div class="aspect-video rounded-3xl overflow-hidden border border-slate-100 shadow-xl relative group">
                                    <img src="${batch.cover}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]">
                                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                         <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-2xl">
                                             <i data-lucide="play" class="w-6 h-6 fill-current translate-x-0.5"></i>
                                         </div>
                                    </div>
                                </div>

                                <div class="space-y-6">
                                    <div class="flex items-end justify-between">
                                         <div class="space-y-1">
                                             <p class="text-5xl font-black text-slate-900 leading-none">${batch.price}</p>
                                             <div class="flex items-center space-x-3">
                                                 <span class="text-lg text-slate-400 line-through font-bold">${batch.originalPrice}</span>
                                                 <span class="text-sm text-orange-600 font-bold uppercase tracking-widest">${batch.discount}</span>
                                             </div>
                                         </div>
                                    </div>

                                    ${isEnrolled ? `
                                        <button onclick="window.os.appMethods.academy.setView('study')" class="w-full py-6 bg-emerald-600 text-white rounded-3xl font-bold text-xl hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all flex items-center justify-center space-x-4">
                                            <i data-lucide="play" class="w-6 h-6 fill-current"></i>
                                            <span>Continue Learning</span>
                                        </button>
                                    ` : `
                                        <button onclick="window.os.appMethods.academy.startEnrollment()" class="w-full py-6 bg-blue-600 text-white rounded-3xl font-bold text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all flex items-center justify-center space-x-4">
                                            <span>Buy Now</span>
                                            <i data-lucide="chevron-right" class="w-6 h-6"></i>
                                        </button>
                                    `}
                                </div>

                                <div class="space-y-4 pt-6 border-t border-slate-50">
                                     <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Batch Includes:</p>
                                     <div class="grid grid-cols-1 gap-3">
                                         <div class="flex items-center space-x-3 text-sm text-slate-600">
                                             <i data-lucide="check" class="w-4 h-4 text-blue-600"></i>
                                             <span>Live + Recorded Classes</span>
                                         </div>
                                         <div class="flex items-center space-x-3 text-sm text-slate-600">
                                             <i data-lucide="check" class="w-4 h-4 text-blue-600"></i>
                                             <span>PDF Notes and DPPs</span>
                                         </div>
                                         <div class="flex items-center space-x-3 text-sm text-slate-600">
                                             <i data-lucide="check" class="w-4 h-4 text-blue-600"></i>
                                             <span>Sectional Tests</span>
                                         </div>
                                     </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderStudyCenter(os) {
        const batch = this.state.selectedBatch;
        if (!this.state.activeSubject) this.state.activeSubject = batch.subjects[0];
        if (!this.state.activeChapter) this.state.activeChapter = this.state.activeSubject?.chapters[0];
        if (!this.state.activeVideo) this.state.activeVideo = this.state.activeChapter?.videos[0];

        const subject = this.state.activeSubject;
        const chapter = this.state.activeChapter;
        const video = this.state.activeVideo;

        return `
            <div class="fixed inset-0 bg-white z-[100] flex flex-col h-screen overflow-hidden">
                <!-- Top Nav -->
                <nav class="h-20 bg-white border-b border-slate-100 px-6 flex items-center justify-between flex-shrink-0 animate-in slide-in-from-top duration-500">
                    <div class="flex items-center space-x-6">
                        <button onclick="window.os.appMethods.academy.setView('dashboard')" class="w-10 h-10 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all">
                            <i data-lucide="arrow-left" class="w-5 h-5"></i>
                        </button>
                        <div class="space-y-0.5">
                            <h5 class="text-sm font-black text-slate-900">${batch.title}</h5>
                            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${subject.title} • ${chapter.title}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="hidden md:flex flex-col items-end text-right mr-4">
                            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                            <p class="text-xs font-black text-slate-900 leading-none">${os.user.displayName}</p>
                        </div>
                        <div class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                             <i data-lucide="user" class="w-5 h-5"></i>
                        </div>
                    </div>
                </nav>

                <div class="flex flex-1 min-h-0">
                    <!-- Sidebar: Curriculum -->
                    <aside class="w-96 border-r border-slate-100 hidden lg:flex flex-col flex-shrink-0 bg-slate-50 animate-in slide-in-from-left duration-700">
                        <div class="p-6 border-b border-slate-100 bg-white">
                             <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Select Subject</p>
                             <div class="flex flex-wrap gap-2">
                                ${batch.subjects.map(s => `
                                    <button onclick="window.os.appMethods.academy.setSubject('${s.id}')" class="px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${this.state.activeSubject.id === s.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'bg-white border border-slate-100 text-slate-600 hover:bg-blue-50'}">
                                        ${s.title.split(':')[0]}
                                    </button>
                                `).join('')}
                             </div>
                        </div>

                        <div class="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                             ${subject.chapters.map(c => `
                                <div class="space-y-2">
                                    <button class="w-full flex items-center justify-between p-4 bg-white rounded-2xl border ${this.state.activeChapter.id === c.id ? 'border-blue-600' : 'border-slate-100'} transition-all group">
                                        <span class="text-xs font-bold text-slate-900 group-hover:text-blue-600">${c.title}</span>
                                        <i data-lucide="chevron-down" class="w-4 h-4 text-slate-300"></i>
                                    </button>
                                    
                                    ${this.state.activeChapter.id === c.id ? `
                                        <div class="space-y-1 pl-2">
                                            ${c.videos?.map(v => `
                                                <button onclick="window.os.appMethods.academy.setVideo('${v.id}')" class="w-full flex items-center space-x-3 p-4 rounded-xl transition-all ${this.state.activeVideo.id === v.id ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-white hover:shadow-sm'} text-left">
                                                    <div class="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                                                         ${this.state.activeVideo.id === v.id ? '<i data-lucide="play" class="w-4 h-4 fill-current"></i>' : '<i data-lucide="circle-play" class="w-4 h-4 opacity-50"></i>'}
                                                    </div>
                                                    <div class="flex-1">
                                                        <p class="text-[11px] font-bold leading-tight">${v.title}</p>
                                                        <p class="text-[9px] font-bold uppercase tracking-widest opacity-60 mt-1">${v.duration}</p>
                                                    </div>
                                                </button>
                                            `).join('')}
                                        </div>
                                    ` : ''}
                                </div>
                             `).join('')}
                        </div>
                    </aside>

                    <!-- Main Player Area -->
                    <main class="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar animate-in fade-in duration-1000">
                        <!-- Video Container -->
                        <div class="bg-slate-900 aspect-video relative shadow-2xl overflow-hidden md:m-8 md:rounded-[40px] border border-slate-800">
                            <iframe 
                                src="${this.getEmbedUrl(video.url)}" 
                                class="absolute inset-0 w-full h-full" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen>
                            </iframe>
                        </div>

                        <div class="px-8 md:px-12 pb-20 space-y-12 max-w-5xl">
                            <!-- Video Info -->
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                                <div class="space-y-4">
                                     <div class="flex items-center space-x-3">
                                         <span class="bg-blue-600 text-white px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest">Ongoing</span>
                                         <p class="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">${subject.title} // Module ${chapter.id}</p>
                                     </div>
                                     <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">${video.title}</h1>
                                </div>
                                <div class="flex items-center gap-4 w-full md:w-auto">
                                     <button class="flex-1 md:flex-none flex items-center justify-center space-x-3 bg-white border border-slate-200 px-8 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-600 hover:bg-white hover:border-blue-200 transition-all shadow-sm">
                                         <i data-lucide="heart" class="w-4 h-4"></i>
                                         <span>Fav</span>
                                     </button>
                                     <button class="flex-1 md:flex-none flex items-center justify-center space-x-3 bg-blue-600 text-white px-10 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
                                         <span>Download Notes</span>
                                     </button>
                                </div>
                            </div>

                            <!-- Tabs -->
                             <div class="space-y-8">
                                <div class="flex items-center space-x-12 border-b border-slate-200">
                                    <button onclick="window.os.appMethods.academy.setTab('videos')" class="pb-4 relative text-sm font-bold uppercase tracking-widest transition-all ${this.state.activeTab === 'videos' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}">
                                        Videos
                                        ${this.state.activeTab === 'videos' ? '<div class="absolute bottom-[-1px] left-0 w-full h-1 bg-blue-600 rounded-full"></div>' : ''}
                                    </button>
                                    <button onclick="window.os.appMethods.academy.setTab('notes')" class="pb-4 relative text-sm font-bold uppercase tracking-widest transition-all ${this.state.activeTab === 'notes' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}">
                                        DPPs & Notes
                                        ${this.state.activeTab === 'notes' ? '<div class="absolute bottom-[-1px] left-0 w-full h-1 bg-blue-600 rounded-full"></div>' : ''}
                                    </button>
                                    <button onclick="window.os.appMethods.academy.setTab('tests')" class="pb-4 relative text-sm font-bold uppercase tracking-widest transition-all ${this.state.activeTab === 'tests' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}">
                                        Assessments
                                        ${this.state.activeTab === 'tests' ? '<div class="absolute bottom-[-1px] left-0 w-full h-1 bg-blue-600 rounded-full"></div>' : ''}
                                    </button>
                                </div>

                                <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    ${this.renderTabContent()}
                                </div>
                             </div>
                        </div>
                    </main>
                </div>
            </div>
        `;
    },

    renderTabContent() {
        const chapter = this.state.activeChapter;
        
        switch (this.state.activeTab) {
            case 'notes':
                return `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                        ${chapter.notes?.map(n => `
                            <div class="bg-white p-6 rounded-[32px] border border-slate-200 flex items-center justify-between hover:border-blue-500 transition-all shadow-sm">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                                         <i data-lucide="file-text" class="w-6 h-6"></i>
                                    </div>
                                    <div>
                                        <p class="font-bold text-slate-900">${n.title}</p>
                                        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Premium Resource</p>
                                    </div>
                                </div>
                                <button onclick="window.open('${n.url}', '_blank')" class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all">
                                    <i data-lucide="download" class="w-5 h-5"></i>
                                </button>
                            </div>
                        `).join('') || '<p class="text-slate-400 italic">No notes uploaded for this chapter yet.</p>'}
                    </div>
                `;
            case 'tests':
                return `
                    <div class="space-y-6 pb-20">
                        ${chapter.tests?.map(t => `
                            <div class="bg-white p-8 rounded-[40px] border border-slate-200 flex items-center justify-between hover:border-blue-500 transition-all shadow-sm">
                                <div class="space-y-4 flex-1">
                                    <div class="flex items-center space-x-3">
                                        <span class="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-bold uppercase tracking-widest border border-emerald-100">Active</span>
                                        <h5 class="text-xl font-black text-slate-900">${t.title}</h5>
                                    </div>
                                    <div class="flex items-center space-x-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                                        <span>20 Qs</span>
                                        <span>30 Mins</span>
                                        <span>Full Marks: 80</span>
                                    </div>
                                </div>
                                <button class="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl shadow-blue-100">Start Test</button>
                            </div>
                        `).join('') || `
                            <div class="py-20 text-center bg-white rounded-[40px] border border-slate-100 border-dashed">
                                <p class="text-slate-400 italic font-bold uppercase tracking-widest text-[10px]">No upcoming tests for this chapter</p>
                            </div>
                        `}
                    </div>
                `;
            default:
                return `
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                        ${chapter.videos?.map(v => `
                            <div onclick="window.os.appMethods.academy.setVideo('${v.id}')" class="group bg-white rounded-[32px] overflow-hidden border ${this.state.activeVideo.id === v.id ? 'border-blue-600 shadow-xl shadow-blue-100' : 'border-slate-100 hover:border-blue-200'} cursor-pointer transition-all duration-500">
                                <div class="aspect-video relative overflow-hidden bg-slate-100">
                                     <img src="https://img.youtube.com/vi/${this.getYoutubeId(v.url)}/maxresdefault.jpg" class="w-full h-full object-cover">
                                     <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                          <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600">
                                               <i data-lucide="play" class="w-5 h-5 fill-current"></i>
                                          </div>
                                     </div>
                                </div>
                                <div class="p-6 space-y-2">
                                     <p class="text-sm font-bold text-slate-900 truncate">${v.title}</p>
                                     <div class="flex items-center justify-between">
                                         <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">${v.duration}</p>
                                         ${v.isFree ? '<span class="text-[8px] font-bold text-emerald-600 uppercase">Demo</span>' : ''}
                                     </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
        }
    },

    // View Logic
    setView(v, os = window.os) {
        this.state.view = v;
        os.refreshApp();
    },

    openBatchDetails(batchId, os = window.os) {
        this.state.selectedBatch = ACADEMY_DATA.find(b => b.id === batchId);
        this.state.view = 'batch-details';
        os.refreshApp();
    },

    startEnrollment(os = window.os) {
        // 🚨 IMPORTANT: Replace this with your actual Google Form URL
        const googleFormUrl = "https://forms.gle/7FML4dnruF7KsPEBA"; 
        
        os.showNotification('Redirecting to Enrollment Form...', 'info');
        
        setTimeout(() => {
            window.open(googleFormUrl, '_blank');
        }, 1000);
    },

    setSubject(sId, os = window.os) {
        this.state.activeSubject = this.state.selectedBatch.subjects.find(s => s.id === sId);
        this.state.activeChapter = this.state.activeSubject.chapters[0];
        this.state.activeVideo = this.state.activeChapter.videos[0];
        os.refreshApp();
    },

    setVideo(vId, os = window.os) {
        this.state.activeVideo = this.state.activeChapter.videos.find(v => v.id === vId);
        os.refreshApp();
    },

    setTab(tId, os = window.os) {
        this.state.activeTab = tId;
        os.refreshApp();
    },

    // Helpers
    getYoutubeId(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    },

    getEmbedUrl(url) {
        const id = this.getYoutubeId(url);
        return `https://www.youtube.com/embed/${id}?autoplay=1&modestbranding=1&rel=0&showinfo=0`;
    }
};
