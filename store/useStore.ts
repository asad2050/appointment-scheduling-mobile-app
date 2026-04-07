import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { providers, categories, Provider } from "../data/mockData";

export interface User {
  name: string;
  email: string;
}

export interface Appointment {
  id: string;
  providerId: string;
  time: string;
  status: "booked" | "cancelled";
  date: string;
}

interface StoreState {
  user: User | null;
  providers: Provider[];
  categories: string[];
  selectedCategory: string;
  selectedSlot: string | null;
  selectedProviderId: string | null;
  appointments: Appointment[];

  login: (user: User) => void;
  logout: () => void;
  setSelectedCategory: (category: string) => void;
  setSelectedSlot: (slot: string | null) => void;
  setSelectedProviderId: (id: string | null) => void;
  bookAppointment: () => void;
  cancelAppointment: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      providers,
      categories,
      selectedCategory: "All",
      selectedSlot: null,
      selectedProviderId: null,
      appointments: [],

      login: (user) => set({ user }),
      logout: () => set({ user: null, appointments: [] }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setSelectedSlot: (slot) => set({ selectedSlot: slot }),
      setSelectedProviderId: (id) => set({ selectedProviderId: id }),

      bookAppointment: () => {
        const { selectedProviderId, selectedSlot, appointments, providers } = get();

        if (!selectedProviderId || !selectedSlot) return;

        const newAppointment: Appointment = {
          id: Date.now().toString(),
          providerId: selectedProviderId,
          time: selectedSlot,
          status: "booked",
          date: new Date().toLocaleDateString(),
        };

        const updatedProviders = providers.map((provider) =>
          provider.id === selectedProviderId
            ? {
                ...provider,
                availableSlots: provider.availableSlots.filter(
                  (slot) => slot !== selectedSlot
                ),
              }
            : provider
        );

        set({
          appointments: [...appointments, newAppointment],
          providers: updatedProviders,
          selectedSlot: null,
        });
      },

      cancelAppointment: (id) =>
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === id ? { ...a, status: "cancelled" } : a
          ),
        })),
    }),
    {
      name: "scheduling-app-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        appointments: state.appointments,
        selectedCategory: state.selectedCategory,
      }),
    }
  )
);
