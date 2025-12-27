'use client';

import { useRouter } from 'next/navigation';

export default function SyncButton({ profile }) {
    const router = useRouter();

    const handleSync = () => {
        // Save to session storage
        const existing = JSON.parse(sessionStorage.getItem('skillSyncRequests') || '[]');
        // Prevent duplicates
        if (!existing.find(r => r.id === profile.id)) {
            existing.push({
                id: profile.id,
                name: profile.name,
                category: profile.categoryTitle,
                status: 'Pending'
            });

            // Logic: Approves the first request if there are 3 or more requests
            let approvedName = null;
            if (existing.length >= 3) {
                // Only trigger approval notification if it wasn't already approved
                if (existing[0].status !== 'Approved') {
                    existing[0].status = 'Approved';
                    approvedName = existing[0].name;
                }
            }

            sessionStorage.setItem('skillSyncRequests', JSON.stringify(existing));

            if (approvedName) {
                router.push(`/home?action=synced&approvedName=${encodeURIComponent(approvedName)}`);
            } else {
                router.push('/home?action=synced');
            }
        } else {
            // Already synced, just go home
            router.push('/home');
        }
    };

    return (
        <button onClick={handleSync} className="sync-button">
            Sync with Me
        </button>
    );
}
