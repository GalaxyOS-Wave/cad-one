import { db, handleFirestoreError, OperationType } from '../firebase.js';
import { collection, query, where, getDocs, doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

export const AdminApp = {
    state: {
        searchEmail: '',
        foundUser: null,
        loading: false,
        message: null
    },

    render(os) {
        // Security check: Only the owner can see the admin UI
        if (os.user?.email !== 'eliteebooksindia@gmail.com') {
            return `
                <div class="flex flex-col items-center justify-center min-h-[50vh] space-y-6 text-center">
                    <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
                        <i data-lucide="shield-alert" class="w-8 h-8"></i>
                    </div>
                    <div class="space-y-2">
                        <h3 class="text-xl font-bold text-slate-900 uppercase">Restricted Access</h3>
                        <p class="text-slate-500 text-sm">Neural Command is reserved for level-1 administrators.</p>
                    </div>
                </div>
            `;
        }

        return `
            <div class="space-y-12 animate-fade-in">
                <div class="max-w-2xl space-y-4">
                    <h2 class="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
                        Neural <span class="text-indigo-500">Command</span>
                    </h2>
                    <p class="text-slate-500 text-lg font-light">Ecosystem administration and user access override.</p>
                </div>

                <!-- Search Section -->
                <div class="bg-slate-50 border border-slate-200 rounded-[32px] p-8 md:p-12 shadow-sm space-y-8">
                    <div class="space-y-2">
                        <h4 class="text-xs font-black uppercase tracking-widest text-slate-400">Identify Target User</h4>
                        <div class="flex flex-col md:flex-row gap-4">
                            <input type="email" id="admin-search-email" value="${this.state.searchEmail}" placeholder="user@gmail.com" 
                                class="flex-1 bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800">
                            <button onclick="AdminApp.searchUser(window.os)" class="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-all flex items-center justify-center space-x-2">
                                ${this.state.loading ? '<div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>' : '<i data-lucide="search" class="w-4 h-4"></i>'}
                                <span>Find User</span>
                            </button>
                        </div>
                    </div>

                    ${this.state.foundUser ? `
                        <div class="pt-8 border-t border-slate-200 animate-scale-in">
                            <div class="flex flex-col md:flex-row items-center gap-6 justify-between">
                                <div class="flex items-center space-x-4">
                                    <img src="${this.state.foundUser.photoURL || 'https://picsum.photos/seed/user/100/100'}" class="w-16 h-16 rounded-2xl border-2 border-slate-200 shadow-sm">
                                    <div>
                                        <h4 class="text-lg font-black text-slate-900">${this.state.foundUser.displayName || 'Anonymous'}</h4>
                                        <p class="text-xs text-slate-400 mono">${this.state.foundUser.email}</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-500">
                                    <i data-lucide="shield-check" class="w-4 h-4"></i>
                                    <span class="text-[10px] font-bold uppercase tracking-widest">${this.state.foundUser.role || 'Standard User'}</span>
                                </div>
                            </div>

                            <!-- Access Controls -->
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                <div class="space-y-6">
                                    <h5 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Modify Privileges</h5>
                                    <div class="flex flex-wrap gap-2">
                                        ${['Standard', 'Premium', 'Elite'].map(role => `
                                            <button onclick="AdminApp.updateRole('${role}', window.os)" class="px-4 py-2 ${this.state.foundUser.role === role ? 'bg-indigo-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'} rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
                                                ${role}
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="space-y-6">
                                    <h5 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Unlock Batches</h5>
                                    <div class="flex flex-wrap gap-2">
                                        ${['b1', 'b2'].map(batchId => {
                                            const isUnlocked = this.state.foundUser.purchasedBatches?.includes(batchId);
                                            return `
                                                <button onclick="AdminApp.toggleBatch('${batchId}', ${isUnlocked}, window.os)" 
                                                    class="px-4 py-2 ${isUnlocked ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'} rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
                                                    Batch ${batchId.toUpperCase()} ${isUnlocked ? '✓' : ''}
                                                </button>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ` : ''}

                    ${this.state.message ? `
                        <div class="p-4 rounded-xl ${this.state.message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'} text-xs font-bold animate-fade-in flex items-center space-x-3">
                            <i data-lucide="${this.state.message.type === 'error' ? 'alert-circle' : 'check-circle'}" class="w-4 h-4"></i>
                            <span>${this.state.message.text}</span>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    },

    async searchUser(os) {
        const input = document.getElementById('admin-search-email');
        if (!input || !input.value) return;

        this.state.loading = true;
        this.state.searchEmail = input.value;
        this.state.message = null;
        os.refreshApp();

        try {
            const usersRef = collection(db, 'users');
            const q = query(usersRef, where('email', '==', this.state.searchEmail.trim()));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                this.state.foundUser = null;
                this.state.message = { type: 'error', text: 'No user found with that neural signature.' };
            } else {
                this.state.foundUser = { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
            }
        } catch (error) {
            console.error(error);
            this.state.message = { type: 'error', text: 'Administrative uplink failed.' };
        } finally {
            this.state.loading = false;
            os.refreshApp();
        }
    },

    async updateRole(newRole, os) {
        if (!this.state.foundUser) return;
        this.state.loading = true;
        os.refreshApp();

        try {
            const userRef = doc(db, 'users', this.state.foundUser.id);
            await updateDoc(userRef, { role: newRole });
            
            this.state.foundUser.role = newRole;
            this.state.message = { type: 'success', text: `Identity updated to ${newRole}.` };
        } catch (error) {
            console.error(error);
            this.state.message = { type: 'error', text: 'Privilege modification failed.' };
        } finally {
            this.state.loading = false;
            os.refreshApp();
        }
    },

    async toggleBatch(batchId, isUnlocked, os) {
        if (!this.state.foundUser) return;
        this.state.loading = true;
        os.refreshApp();

        try {
            const userRef = doc(db, 'users', this.state.foundUser.id);
            if (isUnlocked) {
                await updateDoc(userRef, { purchasedBatches: arrayRemove(batchId) });
                this.state.foundUser.purchasedBatches = this.state.foundUser.purchasedBatches.filter(id => id !== batchId);
            } else {
                await updateDoc(userRef, { purchasedBatches: arrayUnion(batchId) });
                if (!this.state.foundUser.purchasedBatches) this.state.foundUser.purchasedBatches = [];
                this.state.foundUser.purchasedBatches.push(batchId);
            }
            this.state.message = { type: 'success', text: `Access permissions updated.` };
        } catch (error) {
            console.error(error);
            this.state.message = { type: 'error', text: 'Portal activation failed.' };
        } finally {
            this.state.loading = false;
            os.refreshApp();
        }
    }
};

window.AdminApp = AdminApp;
