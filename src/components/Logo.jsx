export default function Logo({ className = "", style = {} }) {
    return (
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ ...style }}>
            <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" opacity="0.3" />
            <defs>
                <linearGradient id="legLeft" x1="11.5" y1="28" x2="20" y2="9" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0EA5E9" />
                    <stop offset="1" stopColor="#312E81" />
                </linearGradient>
                <linearGradient id="legRight" x1="20" y1="9" x2="28.5" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#312E81" />
                    <stop offset="1" stopColor="#C026D3" />
                </linearGradient>
                <linearGradient id="cogGrad" x1="15" y1="16" x2="25" y2="26" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0EA5E9" />
                    <stop offset="1" stopColor="#C026D3" />
                </linearGradient>
            </defs>
            <path d="M20 9 L11.5 28" stroke="url(#legLeft)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M20 9 L28.5 28" stroke="url(#legRight)" strokeWidth="4.5" strokeLinecap="round" />

            {/* Cutouts for Left Leg */}
            <circle cx="13.3" cy="24" r="1.5" fill="var(--bg-primary)" />
            <circle cx="16.4" cy="17" r="1.5" fill="var(--bg-primary)" />

            {/* Cutouts for Right Leg */}
            <circle cx="26.7" cy="24" r="1.5" fill="var(--bg-primary)" />
            <circle cx="23.6" cy="17" r="1.5" fill="var(--bg-primary)" />

            {/* Central Cog */}
            <circle cx="20" cy="21" r="2.5" stroke="url(#cogGrad)" strokeWidth="1.5" />
            <path d="M20 17 V15.5 M20 25 V26.5 M16 21 H14.5 M24 21 H25.5 M17.5 18.5 L16.5 17.5 M22.5 23.5 L23.5 24.5 M17.5 23.5 L16.5 24.5 M22.5 18.5 L23.5 17.5" stroke="url(#cogGrad)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}
