export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            <defs>
                <linearGradient id="skin-gradient-female" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fce5cd" />
                    <stop offset="100%" stopColor="#e5c3a3" />
                </linearGradient>
                <linearGradient id="dress-gradient-female" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8e44ad" />
                    <stop offset="100%" stopColor="#6c3483" />
                </linearGradient>
                 <filter id="shadow-female" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                    <feOffset dx="2" dy="4" />
                    <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            
            <g style={{ filter: 'url(#shadow-female)' }}>
                {/* Body (Dress) */}
                <path d="M 80 105 L 120 105 L 135 230 L 65 230 Z" fill="url(#dress-gradient-female)" />

                {/* Head */}
                <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-female)" />

                {/* Hair */}
                <path d="M 60 40 Q 100 20 140 40 L 145 90 C 120 105, 80 105, 55 90 Z" fill="#4a3c31" />
                <path d="M 60 40 C 40 55, 45 90, 60 100 L 100 95 L 75 70 Z" fill="#3e3228" />
                <path d="M 140 40 C 160 55, 155 90, 140 100 L 100 95 L 125 70 Z" fill="#3e3228" />
                <circle cx="100" cy="35" r="25" fill="#4a3c31" />
                
                {/* Eyes */}
                <circle cx="85" cy="70" r="4.5" fill="white" />
                <circle cx="115" cy="70" r="4.5" fill="white" />
                <circle cx="86" cy="70" r="2.2" fill="#5c483b" />
                <circle cx="114" cy="70" r="2.2" fill="#5c483b" />
                <path d="M 80 64 Q 85 62 90 64" stroke="#5c483b" fill="none" strokeWidth="1.5" />
                <path d="M 110 64 Q 115 62 120 64" stroke="#5c483b" fill="none" strokeWidth="1.5" />

                {/* Mouth */}
                <path d="M 97 85 Q 100 88 103 85" stroke="#a36653" fill="none" strokeWidth="2" strokeLinecap="round" />

                {/* Neck */}
                <rect x="92" y="100" width="16" height="10" fill="url(#skin-gradient-female)" />
                
                {/* Arms */}
                <path d="M 80 115 C 65 130, 60 160, 70 180 L 75 178 C 70 155, 75 130, 82 118 Z" fill="url(#skin-gradient-female)" />
                <path d="M 120 115 C 135 130, 140 160, 130 180 L 125 178 C 130 155, 125 130, 118 118 Z" fill="url(#skin-gradient-female)" />

                {/* Legs */}
                <rect x="80" y="230" width="18" height="60" fill="url(#skin-gradient-female)" />
                <rect x="102" y="230" width="18" height="60" fill="url(#skin-gradient-female)" />

                {/* Feet */}
                <ellipse cx="89" cy="290" rx="12" ry="6" fill="#a44fb3" />
                <ellipse cx="111" cy="290" rx="12" ry="6" fill="#a44fb3" />
            </g>
        </svg>
    );
}