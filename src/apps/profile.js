import { ACADEMY_DATA } from './academy.js';

export const ProfileApp = {
    state: {
        loading: false,
        enrollments: []
    },

    render(os) {
        if (!os.user) {
            return `
                <div class="flex flex-col items-center justify-center h-[50vh] space-y-8 text-center px-4">
                    <div class="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                        <i data-lucide="lock" class="w-8 h-8"></i>
                    </div>
                    <div class="space-y-4">
                        <h2 class="text-3xl font-black tracking-tight text-slate-900 uppercase italic">Access <span class="text-indigo-500">Denied</span></h2>
                        <p class="text-slate-500 max-w-md mx-auto text-base">Please sign in to view your personalized dashboard and course progress.</p>
                    </div>
                    <button onclick="os.handleLogin()" class="px-10 py-4 bg-indigo-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg hover:bg-indigo-600 transition-all flex items-center space-x-4">
                        <i data-lucide="log-in" class="w-4 h-4"></i>
                        <span>Sign In with Google</span>
                    </button>
                </div>
            `;
        }

        const userData = os.userData || {};
        const purchasedBatches = userData.purchasedBatches || [];

        return `
            <div class="space-y-12 animate-fade-in">
                <!-- Profile Header -->
                <div class="bg-slate-900 rounded-[32px] md:rounded-[48px] p-8 md:p-16 text-white relative overflow-hidden shadow-sm">
                    <div class="absolute top-0 right-0 w-1/2 h-full bg-indigo-500/10 blur-3xl rounded-full"></div>
                    <div class="relative flex flex-col md:flex-row items-center md:items-end gap-10">
                        <div class="relative">
                            <img src="${os.user.photoURL}" class="w-32 h-32 md:w-48 md:h-48 rounded-[32px] md:rounded-[40px] border-4 border-white/10 shadow-xl object-cover" referrerPolicy="no-referrer">
                            <div class="absolute -bottom-4 -right-4 w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center border-4 border-slate-900 shadow-lg">
                                <i data-lucide="award" class="w-6 h-6 text-white"></i>
                            </div>
                        </div>
                        <div class="space-y-6 text-center md:text-left flex-1">
                            <div class="space-y-2">
                                <p class="text-[10px] mono text-indigo-400 uppercase tracking-[0.4em] font-bold">Verified Producer</p>
                                <h2 class="text-4xl md:text-6xl font-black tracking-tight uppercase italic">${os.user.displayName}</h2>
                            </div>
                            <div class="flex flex-wrap justify-center md:justify-start gap-3">
                                <div class="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full flex items-center space-x-2">
                                    <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span class="text-[10px] font-bold uppercase tracking-widest">${purchasedBatches.length} Active Batches</span>
                                </div>
                                <button onclick="os.handleLogout()" class="px-5 py-2.5 bg-red-500/10 border border-red-500/20 rounded-full flex items-center space-x-2 hover:bg-red-500/20 transition-all group">
                                    <i data-lucide="log-out" class="w-4 h-4 text-red-500 transition-transform group-hover:-translate-x-1"></i>
                                    <span class="text-[10px] font-bold uppercase tracking-widest text-red-500">Sign Out</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Dashboard Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <!-- My Batches -->
                    <div class="lg:col-span-8 space-y-8">
                        <div class="flex items-center justify-between px-2">
                            <h2 class="text-2xl font-black tracking-tight text-slate-900 uppercase">My <span class="text-indigo-500">Learning Path</span></h2>
                            <button onclick="os.openApp('academy')" class="text-xs font-bold text-indigo-500 uppercase tracking-widest hover:underline">Explore More</button>
                        </div>

                        ${purchasedBatches.length > 0 ? `
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                ${purchasedBatches.map(batchId => {
                                    const batch = this.getBatchInfo(batchId);
                                    return `
                                        <div onclick="os.openApp('academy'); os.appMethods.academy.handleBatchClick('${batchId}', os)" class="group bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6 hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-sm">
                                            <div class="flex items-start justify-between">
                                                <div class="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                                                    <i data-lucide="play" class="w-6 h-6"></i>
                                                </div>
                                                <span class="px-3 py-1 bg-white border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest rounded-lg">Unlocked</span>
                                            </div>
                                            <div class="space-y-2">
                                                <h4 class="text-xl font-bold text-slate-900">${batch.name}</h4>
                                                <p class="text-slate-500 text-sm leading-relaxed line-clamp-2">${batch.description}</p>
                                            </div>
                                            <div class="pt-4 border-t border-slate-200 flex items-center justify-between">
                                                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lifetime Access</span>
                                                <i data-lucide="arrow-right" class="w-4 h-4 text-indigo-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        ` : `
                            <div class="bg-slate-50 border border-slate-200 border-dashed rounded-[40px] p-12 md:p-20 text-center space-y-8">
                                <div class="w-20 h-20 bg-white rounded-3xl border border-slate-200 flex items-center justify-center text-slate-300 mx-auto shadow-sm">
                                    <i data-lucide="book-open" class="w-10 h-10"></i>
                                </div>
                                <div class="space-y-4">
                                    <h3 class="text-2xl font-black text-slate-900 uppercase">Start Your <span class="text-indigo-500">Journey</span></h3>
                                    <p class="text-slate-500 text-base max-w-xs mx-auto">You haven't enrolled in any batches yet. Join our collective today.</p>
                                </div>
                                <button onclick="os.openApp('academy')" class="px-8 py-4 bg-indigo-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg hover:bg-indigo-600 transition-all">
                                    Browse Batches
                                </button>
                            </div>
                        `}
                    </div>

                    <!-- Sidebar: Stats -->
                    <div class="lg:col-span-4 space-y-8">
                        <div class="bg-slate-50 border border-slate-200 rounded-[32px] md:rounded-[40px] p-8 md:p-10 shadow-sm space-y-10">
                            <h4 class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Activity Levels</h4>
                            <div class="space-y-8">
                                ${this.renderProgressItem('Curriculum Progress', 65, 'bg-indigo-500')}
                                ${this.renderProgressItem('Sonic Identity Score', 42, 'bg-emerald-500')}
                                ${this.renderProgressItem('Community Contributions', 88, 'bg-purple-500')}
                            </div>
                        </div>

                        <div class="bg-indigo-500 rounded-[32px] md:rounded-[40px] p-8 md:p-10 text-white space-y-6 shadow-lg relative overflow-hidden group">
                            <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                            <h4 class="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-100/50">Next Pulse</h4>
                            <div class="space-y-4">
                                <p class="text-xl md:text-2xl font-black leading-tight italic uppercase">Complete "Phase 1" to unlock VST Arsenal.</p>
                                <button onclick="os.openApp('academy')" class="w-full py-4 bg-white text-indigo-500 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all">Continue Class</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderProgressItem(label, progress, colorClass) {
        return `
            <div class="space-y-3">
                <div class="flex items-center justify-between">
                    <p class="text-[10px] font-bold uppercase tracking-widest text-slate-500">${label}</p>
                    <p class="text-xs font-black text-slate-900">${progress}%</p>
                </div>
                <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full ${colorClass} rounded-full" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    },

    getBatchInfo(batchId) {
        const batch = ACADEMY_DATA.find(b => b.id === batchId);
        if (batch) {
            return { name: batch.title, description: batch.description };
        }
        return { name: 'Unknown Batch', description: 'Curriculum details pending.' };
    }
};
