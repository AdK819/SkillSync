'use client';
import { useEffect } from 'react';

// This component solely exists to clear the localStorage for 'skillSyncRequests'
// to reset the state as requested by the user.
export default function StateResetter() {
    useEffect(() => {
        console.log("Resetting Sync Requests per user instruction.");
        localStorage.removeItem('skillSyncRequests');
        // Dispatch event to force update if components listen to it (basic implementation relies on mount check)
        window.dispatchEvent(new Event('storage'));
    }, []);

    return null;
}
