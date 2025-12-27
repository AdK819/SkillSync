
import { getCategoryData } from '../../data';
import Link from 'next/link';

export default async function CategoryPage({ params }) {
    const { id } = await params;
    const category = getCategoryData(id);

    if (!category) {
        return (
            <main>
                <div className="container" style={{ marginTop: '40px', textAlign: 'center' }}>
                    <h2>Category not found</h2>
                    <Link href="/home" className="back-button" style={{ justifyContent: 'center', marginTop: '16px' }}>
                        Go Home
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main>
            <nav>
                <div className="container" style={{ width: '100%', padding: 0 }}>
                    <div className="nav-content">
                        <Link href="/home" className="back-button">
                            ← Back
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="container">
                <div className="section-header">
                    <h1 className="section-title" style={{ fontSize: '24px' }}>{category.title}</h1>
                </div>

                <div className="profile-grid">
                    {category.profiles.map((profile, i) => (
                        <Link key={i} href={`/profile/${profile.id}`} style={{ textDecoration: 'none' }}>
                            <div className="profile-card">
                                <div
                                    className="avatar"
                                    style={{ backgroundColor: profile.color }}
                                >
                                    {profile.initials}
                                </div>
                                <h3 className="profile-name">{profile.name}</h3>
                                <p className="profile-role">{profile.role}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
