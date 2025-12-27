'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function MySyncPage() {
    // Client-side state for requests
    const [requests, setRequests] = useState([]);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        // Hydration mismatch fix: only render data after mount
        const loadData = () => {
            const data = JSON.parse(sessionStorage.getItem('skillSyncRequests') || '[]');
            setRequests(data);
        };

        loadData();
        setHydrated(true);

        // Update when storage changes (e.g. from SessionManager)
        window.addEventListener('storage', loadData);
        return () => window.removeEventListener('storage', loadData);
    }, []);

    if (!hydrated) {
        // Loading state or safe default to match server? 
        // For a clean look, let's just return main container empty or null.
        return <main className="mysync-container"></main>;
    }

    if (requests.length === 0) {
        return (
            <main>
                <div className="mysync-container">
                    <div className="mysync-card">
                        <h1 className="mysync-title" style={{ fontSize: '24px' }}>Oops!</h1>
                        <p className="mysync-subtitle" style={{ marginBottom: '32px' }}>Looks like you haven't synced with anybody yet.</p>

                        <Link href="/home" className="mysync-back-btn">
                            Back To Home
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main>
            {/* Nav? User didn't explicitly ask for Nav on MySync but usually good. 
                 I'll omit it on the 'Oops' screen as per original design, but maybe add to list? 
                 Let's keep it simple: Just container.
             */}
            <div className="mysync-container" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
                <div className="mysync-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h1 className="mysync-title">My Sync Requests</h1>

                    <div className="requests-list">
                        {requests.map((req, i) => (
                            <div key={i} className="request-item">
                                <div className="request-info">
                                    <h3>{req.name}</h3>
                                    <p>{req.category}</p>
                                </div>
                                {req.status === 'Approved' ? (
                                    <Link href={`/profile/${req.id}?viewContact=true`} className="view-contact-btn">
                                        View Contact
                                    </Link>
                                ) : (
                                    <span className="status-badge">{req.status}</span>
                                )}
                            </div>
                        ))}
                    </div>

                    <Link href="/home" className="mysync-back-btn" style={{ marginTop: '24px' }}>
                        Back To Home
                    </Link>
                </div>
            </div>
        </main >
    );
}
