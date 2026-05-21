import { create } from 'zustand';
import { UserProfile, UserRole, ActionType, ModuleKey } from '../types/auth.types';
import { RBAC_MATRIX } from '../config/permissions';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isDemoUnlocked: boolean; // Added for Task 1 Demo Gate
  login: (role: UserRole) => void;
  logout: () => void;
  unlockDemo: () => void; // Added for Task 1 Demo Gate
  switchRole: (role: UserRole) => void;
  hasPermission: (module: ModuleKey, action: ActionType) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isDemoUnlocked: false, // Initialized to false per specifications
  login: (role) => {
    // Mock user generation based on role preserving full profile properties
    const mockUser: UserProfile = {
      id: '1',
      name: 'Dr. Arjun Mehta',
      email: `${role}@careplus.edu`,
      avatar: 'https://i.pravatar.cc/150?u=1',
      roles: ['system_admin', 'dean', 'faculty'],
      activeRole: role,
      permissions: [] // Computed in real app
    };
    set({ user: mockUser, isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false, isDemoUnlocked: false }), // Reset passcode on logout
  unlockDemo: () => set({ isDemoUnlocked: true }), // State updater for the passcode box entry
  switchRole: (role) => {
    set((state) => ({
      user: state.user ? { ...state.user, activeRole: role } : null
    }));
  },
  hasPermission: (module, action) => {
    const activeRole = get().user?.activeRole;
    if (!activeRole) return false;
    return RBAC_MATRIX[activeRole][module]?.includes(action) ?? false;
  }
}));