import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GlassInput } from '@/components/auth/SyraGlassInput';
import { SyraButton } from '@/components/auth/SyraButton';
import { SyraCheckbox } from '@/components/auth/SyraCheckbox';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1] as const,
        },
    }),
};

const SignUp = () => {
    const navigate = useNavigate();
    const { register, isLoading } = useAuth();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!fullName || !email || !password || !confirmPassword) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        if (!agreeToTerms) {
            toast.error('Please agree to the Terms of Service and Privacy Policy');
            return;
        }

        // Split full name into first and last name
        const nameParts = fullName.trim().split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        const success = await register(email, password, firstName, lastName);
        if (success) {
            navigate('/');
        }
    };

    const onNavigateToSignIn = () => {
        navigate('/signin');
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Mobile Brand Header - Only visible on mobile */}
            <div className="lg:hidden relative h-48 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1678723357379-d87f2a0ec8ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5NDkwNDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                    }}
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6))',
                    }}
                />
                <div className="relative z-10 flex items-center justify-center h-full text-white">
                    <div className="text-center">
                        <h1
                            className="text-4xl mb-2"
                            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
                        >
                            SYRA
                        </h1>
                        <p
                            className="text-xs tracking-[0.3em] uppercase"
                            style={{ fontFamily: 'Space Mono, monospace' }}
                        >
                            Projecting Fashion. Defining You
                        </p>
                    </div>
                </div>
            </div>

            {/* Left Side - Form Section */}
            <div className="flex-1 relative overflow-hidden bg-white flex items-center justify-center p-6 lg:p-12">
                {/* Decorative gradient orbs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-500 rounded-full blur-[150px] opacity-[0.05]" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-700 rounded-full blur-[150px] opacity-[0.05]" />

                <motion.div
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-md relative z-10"
                >
                    {/* Logo */}
                    <motion.div custom={0} variants={fadeInUp} className="mb-12">
                        <h1
                            className="text-4xl tracking-tight"
                            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
                        >
                            SYRA
                        </h1>
                    </motion.div>

                    {/* Welcome Text */}
                    <motion.div custom={1} variants={fadeInUp} className="mb-8">
                        <h2
                            className="text-4xl md:text-5xl mb-3"
                            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
                        >
                            Join SYRA
                        </h2>
                        <p
                            className="text-black/60 text-sm md:text-base"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                            Start your premium fashion journey
                        </p>
                    </motion.div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <motion.div custom={2} variants={fadeInUp}>
                            <GlassInput
                                label="FULL NAME"
                                type="text"
                                placeholder="Enter your full name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                variant="light"
                                required
                            />
                        </motion.div>

                        <motion.div custom={3} variants={fadeInUp}>
                            <GlassInput
                                label="EMAIL"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                variant="light"
                                required
                            />
                        </motion.div>

                        <motion.div custom={4} variants={fadeInUp}>
                            <GlassInput
                                label="PASSWORD"
                                type="password"
                                placeholder="Create a password (min 6 characters)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                showPasswordToggle
                                variant="light"
                                required
                            />
                            <div className="mt-2">
                                <div className="flex gap-1 mb-1">
                                    {[1, 2, 3].map((level) => {
                                        const getStrength = (pwd: string) => {
                                            if (pwd.length === 0) return { level: 0, color: '' };
                                            if (pwd.length < 6) return { level: 1, color: 'bg-red-500' };
                                            let strength = 0;
                                            if (pwd.length >= 8) strength++;
                                            if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
                                            if (/[0-9]/.test(pwd)) strength++;
                                            if (/[^a-zA-Z0-9]/.test(pwd)) strength++;
                                            if (strength <= 1) return { level: 1, color: 'bg-red-500' };
                                            if (strength === 2) return { level: 2, color: 'bg-yellow-500' };
                                            return { level: 3, color: 'bg-green-500' };
                                        };
                                        const strength = getStrength(password);
                                        return (
                                            <div
                                                key={level}
                                                className={`h-1 flex-1 rounded-full transition-all duration-300 ${level <= strength.level ? strength.color : 'bg-black/20'
                                                    }`}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div custom={5} variants={fadeInUp}>
                            <GlassInput
                                label="CONFIRM PASSWORD"
                                type="password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                showPasswordToggle
                                variant="light"
                                required
                            />
                        </motion.div>

                        <motion.div custom={6} variants={fadeInUp}>
                            <GlassInput
                                label="PHONE NUMBER (OPTIONAL)"
                                type="tel"
                                placeholder="Enter your phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                variant="light"
                            />
                        </motion.div>

                        <motion.div custom={7} variants={fadeInUp}>
                            <SyraCheckbox
                                checked={agreeToTerms}
                                onChange={setAgreeToTerms}
                                label={
                                    <span className="text-black/80">
                                        I agree to SYRA's{' '}
                                        <a href="#" className="text-red-600 font-bold hover:underline">
                                            Terms of Service
                                        </a>
                                        {' '}and{' '}
                                        <a href="#" className="text-red-600 font-bold hover:underline">
                                            Privacy Policy
                                        </a>
                                    </span>
                                }
                                variant="light"
                            />
                        </motion.div>

                        <motion.div custom={8} variants={fadeInUp}>
                            <SyraButton
                                type="submit"
                                variant="primary"
                                className="w-full"
                                loading={isLoading}
                            >
                                Create Account
                            </SyraButton>
                        </motion.div>

                        {/* Divider */}
                        <motion.div custom={9} variants={fadeInUp} className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-black/20" />
                            </div>
                            <div className="relative flex justify-center">
                                <span
                                    className="bg-white px-4 text-sm text-black/60"
                                    style={{ fontFamily: 'Inter, sans-serif' }}
                                >
                                    OR
                                </span>
                            </div>
                        </motion.div>

                        {/* Social Sign Up */}
                        <motion.div custom={10} variants={fadeInUp} className="grid grid-cols-3 gap-4">
                            <SyraButton variant="secondary" className="!py-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path
                                        fill="currentColor"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                            </SyraButton>
                            <SyraButton variant="secondary" className="!py-3">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </SyraButton>
                            <SyraButton variant="secondary" className="!py-3">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                            </SyraButton>
                        </motion.div>

                        {/* Sign In Link */}
                        <motion.div custom={11} variants={fadeInUp} className="text-center pt-4">
                            <p
                                className="text-sm text-black/60"
                                style={{ fontFamily: 'Inter, sans-serif' }}
                            >
                                Already have an account?{' '}
                                <a
                                    href="#"
                                    className="text-red-600 font-bold hover:underline"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigateToSignIn();
                                    }}
                                >
                                    Sign In
                                </a>
                            </p>
                        </motion.div>
                    </form>
                </motion.div>
            </div>

            {/* Right Side - Brand Section */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1678723357379-d87f2a0ec8ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5NDkwNDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                    }}
                />

                {/* Gradient Overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
                    }}
                />

                {/* Vignette Effect */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.15) 100%)',
                    }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center p-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="text-center"
                    >
                        <h1
                            className="text-7xl mb-6"
                            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
                        >
                            SYRA
                        </h1>
                        <p
                            className="text-sm tracking-[0.3em] uppercase opacity-90"
                            style={{ fontFamily: 'Space Mono, monospace' }}
                        >
                            Projecting Fashion. Defining You
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
