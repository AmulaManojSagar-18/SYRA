import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

// API Base URL
const API_URL = 'http://localhost:5000/api';

// Custom Event for auth state changes
export const AUTH_STATE_CHANGE_EVENT = 'syra_auth_state_change';

// Types
interface User {
    id: number;
    email: string;
    firstName: string | null;
    lastName: string | null;
    role?: 'user' | 'admin';
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (firstName: string, lastName: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const TOKEN_KEY = 'syra_token';
const USER_KEY = 'syra_user';
const GUEST_ID_KEY = 'syra_guest_id';

// Dispatch auth state change event
const dispatchAuthStateChange = (type: 'login' | 'logout' | 'register') => {
    const event = new CustomEvent(AUTH_STATE_CHANGE_EVENT, { detail: { type } });
    window.dispatchEvent(event);
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize auth state from localStorage and optionally validate with server
    useEffect(() => {
        const initializeAuth = async () => {
            const storedToken = localStorage.getItem(TOKEN_KEY);
            const storedUser = localStorage.getItem(USER_KEY);

            if (storedToken && storedUser) {
                try {
                    const parsedUser = JSON.parse(storedUser);

                    // Set initial state from localStorage for fast UI rendering
                    setToken(storedToken);
                    setUser(parsedUser);

                    // Optionally validate token with server (non-blocking)
                    // This ensures the session is still valid
                    try {
                        const response = await fetch(`${API_URL}/auth/me`, {
                            headers: {
                                'Authorization': `Bearer ${storedToken}`
                            }
                        });

                        if (response.ok) {
                            const data = await response.json();
                            if (data.success && data.data) {
                                // Update user with fresh data from server
                                const freshUser = {
                                    id: data.data.id,
                                    email: data.data.email,
                                    firstName: data.data.firstName,
                                    lastName: data.data.lastName,
                                    role: data.data.role
                                };
                                setUser(freshUser);
                                localStorage.setItem(USER_KEY, JSON.stringify(freshUser));
                            }
                        } else if (response.status === 401 || response.status === 403) {
                            // Token is invalid or expired, clear auth state
                            console.log('[Auth] Token invalid, clearing session');
                            localStorage.removeItem(TOKEN_KEY);
                            localStorage.removeItem(USER_KEY);
                            setToken(null);
                            setUser(null);
                        }
                    } catch (validateError) {
                        // Network error - keep using cached data
                        console.log('[Auth] Could not validate session, using cached data');
                    }
                } catch (error) {
                    console.error('Error parsing stored user:', error);
                    localStorage.removeItem(TOKEN_KEY);
                    localStorage.removeItem(USER_KEY);
                }
            }

            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    // Get or create guest ID
    const getGuestId = (): string => {
        let guestId = localStorage.getItem(GUEST_ID_KEY);
        if (!guestId) {
            guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            localStorage.setItem(GUEST_ID_KEY, guestId);
        }
        return guestId;
    };

    // Merge guest cart to user cart after login
    const mergeGuestCart = async (authToken: string): Promise<void> => {
        const guestId = localStorage.getItem(GUEST_ID_KEY);
        if (!guestId) return;

        try {
            await fetch(`${API_URL}/auth/merge-cart`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({ guestId })
            });
            // Clear guest ID after successful merge
            localStorage.removeItem(GUEST_ID_KEY);
        } catch (error) {
            console.error('Error merging guest cart:', error);
        }
    };

    // Login
    const login = useCallback(async (email: string, password: string): Promise<boolean> => {
        try {
            setIsLoading(true);
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                toast.error(data.error || 'Login failed');
                return false;
            }

            // Store token and user
            const { token: authToken, user: userData } = data.data;
            localStorage.setItem(TOKEN_KEY, authToken);
            localStorage.setItem(USER_KEY, JSON.stringify(userData));

            setToken(authToken);
            setUser(userData);

            // Merge guest cart
            await mergeGuestCart(authToken);

            // Dispatch login event to refresh all data
            dispatchAuthStateChange('login');

            toast.success('Welcome back!');
            return true;
        } catch (error) {
            console.error('Login error:', error);
            toast.error('Login failed. Please try again.');
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Register
    const register = useCallback(async (
        email: string,
        password: string,
        firstName?: string,
        lastName?: string
    ): Promise<boolean> => {
        try {
            setIsLoading(true);
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password, firstName, lastName })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                toast.error(data.error || 'Registration failed');
                return false;
            }

            // Store token and user
            const { token: authToken, user: userData } = data.data;
            localStorage.setItem(TOKEN_KEY, authToken);
            localStorage.setItem(USER_KEY, JSON.stringify(userData));

            setToken(authToken);
            setUser(userData);

            // Merge guest cart
            await mergeGuestCart(authToken);

            // Dispatch register event to refresh all data
            dispatchAuthStateChange('register');

            toast.success('Account created successfully!');
            return true;
        } catch (error) {
            console.error('Register error:', error);
            toast.error('Registration failed. Please try again.');
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Logout - CLEAN SLATE RESET
    const logout = useCallback(() => {
        // 1. Clear all auth-related localStorage items
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);

        // 2. Clear legacy userId if exists
        localStorage.removeItem('userId');

        // 3. Generate new guest ID for fresh session
        const newGuestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem(GUEST_ID_KEY, newGuestId);

        // 4. Clear React state
        setToken(null);
        setUser(null);

        // 5. Dispatch logout event to trigger state reset in all contexts
        dispatchAuthStateChange('logout');

        toast.success('Logged out successfully');
    }, []);

    // Update Profile
    const updateProfile = useCallback(async (firstName: string, lastName: string): Promise<boolean> => {
        if (!token) {
            toast.error('Please login first');
            return false;
        }

        try {
            const response = await fetch(`${API_URL}/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ firstName, lastName })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                toast.error(data.error || 'Failed to update profile');
                return false;
            }

            // Update local user state
            const updatedUser = { ...user!, firstName, lastName };
            setUser(updatedUser);
            localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));

            toast.success('Profile updated successfully');
            return true;
        } catch (error) {
            console.error('Update profile error:', error);
            toast.error('Failed to update profile');
            return false;
        }
    }, [token, user]);

    const value: AuthContextType = {
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        register,
        logout,
        updateProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

// Helper to get current user ID (authenticated or guest)
export const getCurrentUserId = (): string => {
    const storedUser = localStorage.getItem(USER_KEY);
    if (storedUser) {
        try {
            const user = JSON.parse(storedUser);
            return user.id.toString();
        } catch {
            // Fall through to guest ID
        }
    }

    // Return guest ID
    let guestId = localStorage.getItem(GUEST_ID_KEY);
    if (!guestId) {
        guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem(GUEST_ID_KEY, guestId);
    }
    return guestId;
};

// Helper to get auth headers
export const getAuthHeaders = (): Record<string, string> => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
        return { 'Authorization': `Bearer ${token}` };
    }
    return {};
};

export default AuthContext;
