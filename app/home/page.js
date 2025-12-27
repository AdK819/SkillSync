import { getSections } from '../data';
import Link from 'next/link';

import Navbar from '../components/Navbar';
import HomeToast from '../components/HomeToast';

export default function Feed() {
    const sections = getSections();

    return (
        <main>
            <HomeToast />
            <Navbar />

            <div className="container">
                {sections.map((section, idx) => {
                    let displayLimit = 3;
                    const isAllCategory = idx === 0;
                    const isMajor = idx === 1 || idx === 2;

                    if (isAllCategory || isMajor) {
                        displayLimit = 4;
                    }

                    const total = section.profiles.length;
                    const showSeeAll = total >= 4 && total > displayLimit;
                    const visibleProfiles = section.profiles.slice(0, displayLimit);

                    return (
                        <div key={idx} className="section-wrapper">
                            <div className="section-header">
                                <h2 className="section-title">{section.title}</h2>
                                {showSeeAll && (
                                    <Link href={`/category/${section.id}`} className="see-all">
                                        See all
                                    </Link>
                                )}
                            </div>

                            <div className="horizontal-scroll no-scrollbar">
                                {visibleProfiles.map((profile, pIdx) => (
                                    <Link key={pIdx} href={`/profile/${profile.id}`} style={{ textDecoration: 'none' }}>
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
                    );
                })}
            </div>
        </main>
    );
}
