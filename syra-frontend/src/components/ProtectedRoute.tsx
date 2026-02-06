import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Logo from './Logo';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * ProtectedRoute component that guards routes requiring authentication.
 * It waits for the auth state to be hydrated before making redirect decisions.
 */
const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // Show loading screen while auth state is being hydrated
    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    {/* Pulsing SYRA Logo */}
                    <div className="animate-pulse">
                        <Logo className="text-4xl" />
                    </div>
                    <p className="text-foreground/40 mt-4 text-sm uppercase tracking-widest">
                        Loading...
                    </p>
                </div>
            </div>
        );
    }

    // If not authenticated after loading completes, redirect to signin
    if (!isAuthenticated) {
        // Save the attempted URL for redirecting back after login
        return <Navigate to="/signin" state={{ from: location }} replace />;
    }

    // User is authenticated, render the protected content
    return <>{children}</>;
};

export default ProtectedRoute;
