// import { create } from 'zustand';

// export const useUIStore = create((set) => ({
//   toasts: [],
//   isSidebarCollapsed: false,

//   toggleSidebar: () => {
//     set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed }));
//   },

//   addToast: (message, type = 'info') => {
//     const id = Date.now() + Math.random().toString(36).substring(2, 9);
//     set((state) => ({
//       toasts: [...state.toasts, { id, message, type }]
//     }));

//     setTimeout(() => {
//       set((state) => ({
//         toasts: state.toasts.filter((t) => t.id !== id)
//       }));
//     }, 4500);
//   },

//   removeToast: (id) => {
//     set((state) => ({
//       toasts: state.toasts.filter((t) => t.id !== id)
//     }));
//   }
// }));



import { create } from 'zustand';

export const useUIStore = create((set) => ({
  toasts: [],
  isSidebarCollapsed: typeof window !== 'undefined' ? window.innerWidth < 768 : false,

  toggleSidebar: () => {
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed }));
  },

  closeSidebar: () => {
    set({ isSidebarCollapsed: true });
  },

  addToast: (message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));

    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      }));
    }, 4500);
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    }));
  }
}));