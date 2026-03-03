import React, { useState, useEffect } from 'react';
import { STUDENTS } from '../../utils/studentData';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { User, Lock, Eye, EyeOff, Loader2, ArrowLeft, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [activeRole, setActiveRole] = useState('student');
    const [formData, setFormData] = useState({
        identifier: '',
        credential: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isForgotMode, setIsForgotMode] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const validCredentials = {
        admin: [{ id: 'admin', pass: '1234' }],
        hod: [
            { id: 'jaffer', pass: '1234' },
            { id: 'robert', pass: '1234' },
            { id: 'hod_user', pass: '1234' }
        ],
        placement: [
            { id: 'placement', pass: '123' }
        ],
        faculty: [
            { id: 'faculty_user', pass: '1234' },
            { id: 'manjusree', pass: '1234' },
            { id: 'ramesh', pass: '1234' },
            { id: 'wahida', pass: '1234' },
            { id: 'nasrin', pass: '1234' },
            { id: 'sunil', pass: '1234' },
            { id: 'shreedar', pass: '1234' },
            { id: 'hasib', pass: '1234' },
            { id: 'supriya', pass: '1234' },
            { id: 'bindu', pass: '1234' },
            { id: 'rafiq', pass: '1234' }
        ],
        student: STUDENTS.map(s => ({ id: s.name, pass: s.usn }))
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate network delay for effect
        await new Promise(resolve => setTimeout(resolve, 800));

        const users = validCredentials[activeRole];
        const user = users.find(
            u => u.id.toLowerCase() === formData.identifier.toLowerCase() && u.pass === formData.credential
        );

        if (user) {
            const userData = {
                role: activeRole,
                name: user.id,
                id: formData.credential
            };
            login(userData);
            navigate(`/dashboard/${activeRole}`);
        } else {
            setError(`Invalid ${activeRole} identifier or password. Please try again.`);
            setIsLoading(false);
        }
    };

    const handleForgotSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const users = validCredentials[activeRole];
        const userExists = users.some(u => u.id.toLowerCase() === formData.identifier.toLowerCase());

        if (userExists) {
            setSuccessMessage(`A password reset link has been sent to the registered contact for ${formData.identifier}.`);
            setIsLoading(false);
        } else {
            setError(`Account with identifier "${formData.identifier}" not found in the ${activeRole} registry.`);
            setIsLoading(false);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const roles = [
        { id: 'admin', label: 'Admin' },
        { id: 'hod', label: 'HOD' },
        { id: 'placement', label: 'Placement' },
        { id: 'faculty', label: 'Faculty' },
        { id: 'student', label: 'Student' }
    ];

    return (
        <div className={`login-page ${isLoaded ? 'loaded' : ''}`}>
            {/* Background Background */}
            <div
                className="login-background-image"
                style={{ backgroundImage: 'url("/assets/campus.jpg")' }}
            />
            <div className="login-overlay" />

            <div className="login-container">
                <div className="login-branding">
                    <div className="login-logo-wrapper">
                        <GraduationCap size={40} className="login-logo-icon" />
                    </div>
                    <div className="login-brand-text">
                        <h1 className="login-institution-name">SGP BALLARI</h1>
                        <p className="login-portal-label">Academic Management System</p>
                    </div>
                </div>

                <div className="login-card">
                    <div className="role-selector">
                        {roles.map((role) => (
                            <button
                                key={role.id}
                                className={`role-tab ${activeRole === role.id ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveRole(role.id);
                                    setError('');
                                    setSuccessMessage('');
                                    setFormData({ identifier: '', credential: '' });
                                }}
                                type="button"
                            >
                                {role.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {!isForgotMode ? (
                            <motion.form
                                key="login"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                onSubmit={handleLogin}
                                className="login-form"
                            >
                                <div className="input-wrapper">
                                    <User className="input-icon" size={20} />
                                    <input
                                        type="text"
                                        placeholder={`Enter ${activeRole === 'student' ? 'Student Name' : 'Username'}`}
                                        value={formData.identifier}
                                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                                        required
                                        className="login-input"
                                    />
                                </div>

                                <div className="input-wrapper">
                                    <Lock className="input-icon" size={20} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter Password"
                                        value={formData.credential}
                                        onChange={(e) => setFormData({ ...formData, identifier: formData.identifier, credential: e.target.value })}
                                        required
                                        className="login-input"
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={togglePasswordVisibility}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {error && <div className="error-message">{error}</div>}

                                <div className="forgot-password">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsForgotMode(true);
                                            setError('');
                                            setSuccessMessage('');
                                        }}
                                        className="forgot-link"
                                    >
                                        Forgot Password?
                                    </button>
                                </div>

                                <button type="submit" className="login-button" disabled={isLoading}>
                                    {isLoading ? (
                                        <Loader2 className="spinner" size={20} />
                                    ) : (
                                        `Login as ${roles.find(r => r.id === activeRole)?.label}`
                                    )}
                                </button>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="forgot"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                onSubmit={handleForgotSubmit}
                                className="login-form"
                            >
                                <h2 className="form-title">Reset Password</h2>
                                <p className="form-subtitle">Enter your {activeRole === 'student' ? 'Student Name' : 'Username'} to receive a reset link.</p>

                                <div className="input-wrapper">
                                    <User className="input-icon" size={20} />
                                    <input
                                        type="text"
                                        placeholder={`Enter ${activeRole === 'student' ? 'Student Name' : 'Username'}`}
                                        value={formData.identifier}
                                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                                        required
                                        className="login-input"
                                    />
                                </div>

                                {error && <div className="error-message">{error}</div>}
                                {successMessage && <div className="success-message">{successMessage}</div>}

                                <div className="forgot-password">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsForgotMode(false);
                                            setError('');
                                            setSuccessMessage('');
                                        }}
                                        className="forgot-link"
                                    >
                                        Back to Login
                                    </button>
                                </div>

                                <button type="submit" className="login-button" disabled={isLoading || !!successMessage}>
                                    {isLoading ? (
                                        <Loader2 className="spinner" size={20} />
                                    ) : (
                                        "Send Reset Link"
                                    )}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                <div className="back-navigation">
                    <button onClick={() => navigate('/')} className="back-button">
                        <ArrowLeft size={18} />
                        <span>Back to Home</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
