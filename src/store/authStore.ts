// src/store/authStore.ts
import { create } from 'zustand';
import { UserProfile, UserRole, ActionType, ModuleKey } from '../types/auth.types';
import { RBAC_MATRIX } from '../config/permissions';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  hasPermission: (module: ModuleKey, action: ActionType) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  login: (role) => {
    // Mock user generation based on role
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
  logout: () => set({ user: null, isAuthenticated: false }),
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