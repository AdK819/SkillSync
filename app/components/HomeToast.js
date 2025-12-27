'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function HomeToastContent() {
    const searchParams = useSearchParams();
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState('');

    const approvedName = searchParams.get('approvedName');
    const action = searchParams.get('action');

    useEffect(() => {
        if (action === 'synced') {
            // Set message based on CURRENT params before they are cleared
            if (approvedName) {
                setMessage(`Request approved by ${approvedName}. Kindly check My Sync`);
            } else {
                setMessage("Your Sync Request has been sent. Kindly wait for the approval.");
            }

            setShow(true);

            // Clean URL after short delay
            const newUrl = window.location.pathname;
            window.history.replaceState({}, '', newUrl);

            // Hide after 4 seconds (slightly longer for reading names)
            const timer = setTimeout(() => setShow(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [action, approvedName]); // Depend on values, not whole searchParams object to avoid loops if possible, though searchParams is stable usually.

    if (!show) return null;

    return (
        <div className="toast-success">
            <div className="tick-circle">✓</div>
            <span style={{ fontSize: '14px', fontWeight: 500, color: '#333' }}>
                {message}
            </span>
        </div>
    );
}

export default function HomeToast() {
    return (
        <Suspense fallback={null}>
            <HomeToastContent />
        </Suspense>
    );
}
