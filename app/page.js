'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Welcome() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        collegeName: '',
        collegeId: ''
    });

    const isFormValid = formData.name && formData.collegeName && formData.collegeId;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNext = () => {
        if (isFormValid) {
            router.push('/home');
        }
    };

    return (
        <main className="welcome-container">
            <div className="welcome-content">
                {/* Logo Placeholder - Matches purple swirl concept */}
                <div className="logo-container">
                    <img src="/logo.png" alt="SkillSync Logo" width="120" height="120" style={{ objectFit: 'contain' }} />
                </div>

                <h1 className="welcome-title">Welcome to SkillSync!</h1>
                <p className="welcome-subtitle">Kindly enter the following Details</p>

                <div className="input-group">
                    <label className="input-label">Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="clean-input"
                    />
                </div>

                <div className="input-group">
                    <label className="input-label">College Name</label>
                    <input
                        type="text"
                        name="collegeName"
                        placeholder="Enter your college name"
                        value={formData.collegeName}
                        onChange={handleInputChange}
                        className="clean-input"
                    />
                </div>

                <div className="input-group">
                    <label className="input-label">College ID</label>
                    <input
                        type="text"
                        name="collegeId"
                        placeholder="Enter your college ID"
                        value={formData.collegeId}
                        onChange={handleInputChange}
                        className="clean-input"
                    />
                </div>

                {isFormValid && (
                    <button onClick={handleNext} className="next-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                )}
            </div>
        </main>
    );
}
