import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface TeamSlots {
  Duelist: string;
  Initiator: string;
  Controller: string;
  Sentinel: string;
  Flex: string;
}

interface ValoState {
  savedIds: string[];
  teamSlots: TeamSlots;
  toggleSaved: (id: string) => void;
  removeSaved: (id: string) => void;
  setTeamSlot: (slot: keyof TeamSlots, agentId: string) => void;
  clearTeam: () => void;
}

const emptyTeam: TeamSlots = {
  Duelist: '',
  Initiator: '',
  Controller: '',
  Sentinel: '',
  Flex: '',
};

export const useValoStore = create<ValoState>()(
  persist(
    (set) => ({
      savedIds: [],
      teamSlots: emptyTeam,
      toggleSaved: (id) =>
        set((state) => ({
          savedIds: state.savedIds.includes(id)
            ? state.savedIds.filter((savedId) => savedId !== id)
            : [...state.savedIds, id],
        })),
      removeSaved: (id) =>
        set((state) => ({ savedIds: state.savedIds.filter((savedId) => savedId !== id) })),
      setTeamSlot: (slot, agentId) =>
        set((state) => ({ teamSlots: { ...state.teamSlots, [slot]: agentId } })),
      clearTeam: () => set({ teamSlots: emptyTeam }),
    }),
    {
      name: 'valopro-guide-storage',
      // Migrate saved agents/team from the previous ValoWiki project key.
      storage: createJSONStorage(() => ({
        getItem: (name) => localStorage.getItem(name) ?? localStorage.getItem('valowiki-storage'),
        setItem: (name, value) => localStorage.setItem(name, value),
        removeItem: (name) => localStorage.removeItem(name),
      })),
      partialize: (state) => ({ savedIds: state.savedIds, teamSlots: state.teamSlots }),
    },
  ),
);
