'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <>
            <nav>
                <div className="container" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
                    {/* Menu on the LEFT */}
                    <div className="menu-icon" onClick={toggleMenu}>
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                    </div>

                    {/* Logo on the RIGHT */}
                    <img src="/logo.png" alt="SkillSync Logo" width="45" height="45" style={{ objectFit: 'contain' }} />
                </div>
            </nav>

            {/* Menu Drawer */}
            {isMenuOpen && (
                <>
                    <div className="menu-overlay" onClick={toggleMenu}></div>
                    <div className="menu-drawer">
                        <button className="close-menu" onClick={toggleMenu}>×</button>
                        <div className="menu-items">
                            <Link href="#" className="menu-link">Sign Up</Link>
                            <Link href="#" className="menu-link">Log In</Link>
                            <Link href="/mysync" className="menu-link" onClick={toggleMenu}>My Sync</Link>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
