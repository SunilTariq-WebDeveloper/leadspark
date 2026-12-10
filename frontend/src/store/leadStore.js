import { create } from 'zustand';

export const useLeadStore = create((set, get) => ({
  searchResults: [],
  totalFound: 0,
  currentQuery: {
    keyword: '',
    country: '',
    city: ''
  },
  apiConfigured: true,
  isSearching: false,
  searchProgressMessage: '',
  selectedLead: null,
  isDetailsModalOpen: false,
  isAnalysisModalOpen: false,
  isOutreachModalOpen: false,
  activeLeadForAi: null,

  setSearchResults: (data) => {
    set({
      searchResults: data.leads || [],
      totalFound: data.total || 0,
      currentQuery: {
        keyword: data.keyword || '',
        country: data.country || '',
        city: data.city || ''
      },
      apiConfigured: data.api_configured !== false
    });
  },

  setIsSearching: (isSearching, message = '') => {
    set({ isSearching, searchProgressMessage: message });
  },

  openDetailsModal: (lead) => {
    set({ selectedLead: lead, isDetailsModalOpen: true });
  },

  closeDetailsModal: () => {
    set({ selectedLead: null, isDetailsModalOpen: false });
  },

  openAnalysisModal: (lead) => {
    set({ activeLeadForAi: lead, isAnalysisModalOpen: true });
  },

  closeAnalysisModal: () => {
    set({ activeLeadForAi: null, isAnalysisModalOpen: false });
  },

  openOutreachModal: (lead) => {
    set({ activeLeadForAi: lead, isOutreachModalOpen: true });
  },

  closeOutreachModal: () => {
    set({ activeLeadForAi: null, isOutreachModalOpen: false });
  },

  updateLeadInResults: (placeId, updates) => {
    const list = get().searchResults.map((item) =>
      item.place_id === placeId ? { ...item, ...updates } : item
    );
    set({ searchResults: list });
  }
}));

