import { getProfile } from '../../data';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import SyncButton from '../../components/SyncButton';

// Important: Next.js 15+ needs `params` to be awaited in async component if accessing params
// Server Component handling params and searchParams
export default async function ProfilePage({ params, searchParams }) {
    const { id } = await params;
    const { viewContact } = await searchParams; // Next.js 15 searchParams is promise
    const profile = getProfile(id);

    if (!profile) {
        return (
            <main>
                <Navbar />
                <div className="container" style={{ textAlign: 'center', marginTop: '40px' }}>
                    <h2>Profile not found</h2>
                    <Link href="/home" className="back-button" style={{ justifyContent: 'center', marginTop: '16px' }}>
                        Back to Feed
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main>
            <Navbar />

            <div className="container profile-detail-container">
                <Link href="/home" className="back-button" style={{ marginBottom: '24px' }}>
                    ← Back
                </Link>

                <div className="profile-detail-card">
                    {/* DP Icon Center */}
                    <div className="avatar detail-avatar" style={{ backgroundColor: profile.color }}>
                        {profile.initials}
                    </div>

                    {/* Name */}
                    <h1 className="detail-name">{profile.name}</h1>

                    {/* Role / Featured Under */}
                    <p className="detail-category">
                        Featured under : <strong>{profile.categoryTitle}</strong>
                    </p>

                    {/* Contact Info (if approved/viewContact=true) */}
                    {viewContact === 'true' && (
                        <div className="contact-info-section" style={{
                            marginBottom: '24px',
                            padding: '16px',
                            background: '#F0FDF4',
                            borderRadius: '8px',
                            border: '1px solid #BBF7D0',
                            width: '100%'
                        }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#166534', marginBottom: '8px' }}>Contact Information :</h3>
                            <p style={{ fontSize: '18px', fontWeight: '600', color: '#15803D' }}>
                                +91 {Math.floor(1000000000 + Math.random() * 9000000000)}
                            </p>
                        </div>
                    )}

                    {/* Skillset */}
                    <div className="detail-section">
                        <p className="detail-label">My Skillset :</p>
                        <div className="skill-tags">
                            {profile.skills && profile.skills.map((skill, i) => (
                                <span key={i} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="detail-links">
                        <p>
                            You can find my Projects : <a href={profile.github} target="_blank" rel="noopener noreferrer" className="detail-link">{profile.github}</a>
                        </p>
                        <p>
                            You can find my Achievements : <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="detail-link">{profile.linkedin}</a>
                        </p>
                    </div>

                    {/* Sync Button */}
                    <SyncButton profile={profile} />
                </div>
            </div>
        </main>
    );
}
