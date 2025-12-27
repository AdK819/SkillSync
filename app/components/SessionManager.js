'use client';
import { useEffect } from 'react';

export default function SessionManager() {
    useEffect(() => {
        // Check if the server has been restarted (data-boot-time changed)
        const bootTime = document.body.dataset.bootTime;
        const storedTime = sessionStorage.getItem('skillSyncBootTime');

        if (bootTime && bootTime !== storedTime) {
            // Server restarted or new session -> Clear requests
            console.log('New session detected. Clearing Sync Requests.');
            sessionStorage.removeItem('skillSyncRequests');
            sessionStorage.setItem('skillSyncBootTime', bootTime);

            // Force UI update if needed (dispatch event)
            window.dispatchEvent(new Event('storage'));
        }
    }, []);

    return null;
}
