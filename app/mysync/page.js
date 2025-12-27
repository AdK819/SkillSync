
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function MySyncPage() {
    return (
        <main>
            {/* Re-using Navbar or leaving empty? The user just said "show the Oops msg". 
           Usually pages should have nav. I'll add the Navbar for consistency. */}

            <div className="mysync-container">
                <div className="mysync-card">
                    {/* New Message */}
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
