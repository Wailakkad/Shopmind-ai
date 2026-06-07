import { create } from 'zustand';

interface UiState {
  isSidebarOpen: boolean;
  theme: 'dark';
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isSidebarOpen: true,
  theme: 'dark', // Hardcoded dark theme focus per design system specs
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
}));
