
import './globals.css';

export const metadata = {
    title: 'SkillSync',
    description: 'Find the best developers for your project',
}

import SessionManager from './components/SessionManager';

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                {/* Using Mulish as main font similar to the clean sans-serif in the screenshot (or Outfit if preferred, but Mulish is very close to 'Open Sans' style often used in these) */}
                {/* The screenshot looks like a rounded geometric sans. 'Outfit' is already good. I will stick with Outfit but maybe tweak weights. */}
                {/* Let's double check the screenshot. It's very clean. I'll stick with Outfit as it's modern and matches the vibe well. */}
                <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </head>
            <body data-boot-time={new Date().getTime()}>
                <SessionManager />
                {children}
            </body>
        </html>
    )
}
