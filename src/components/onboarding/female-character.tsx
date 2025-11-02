export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            <defs>
                <linearGradient id="skin-gradient-female" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fce5cd" />
                    <stop offset="100%" stopColor="#e5c3a3" />
                </linearGradient>
                <linearGradient id="dress-gradient-female" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e91e63" />
                    <stop offset="100%" stopColor="#c2185b" />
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
                {/* Head */}
                <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-female)" />

                {/* Hair */}
                <path d="M 60 40 Q 100 10 140 40 L 150 100 C 140 110, 60 110, 50 100 Z" fill="#6d4c41" />
                <path d="M 60 40 C 40 60, 45 100, 65 110 L 100 100 L 70 70 Z" fill="#5d4037" />
                <path d="M 140 40 C 160 60, 155 100, 135 110 L 100 100 L 130 70 Z" fill="#5d4037" />
                <circle cx="100" cy="35" r="20" fill="#6d4c41" />

                {/* Eyes */}
                <circle cx="85" cy="70" r="5" fill="white" />
                <circle cx="115" cy="70" r="5" fill="white" />
                <circle cx="87" cy="70" r="2.5" fill="#4a3b2b" />
                <circle cx="113" cy="70" r="2.5" fill="#4a3b2b" />
                <path d="M 80 62 Q 85 59 90 62" stroke="#4a3b2b" fill="none" strokeWidth="2" />
                <path d="M 110 62 Q 115 59 120 62" stroke="#4a3b2b" fill="none" strokeWidth="2" />
                
                {/* Mouth */}
                <path d="M 95 85 Q 100 90 105 85" stroke="#d81b60" fill="none" strokeWidth="2" strokeLinecap="round" />

                {/* Body (Dress) */}
                <path d="M 80 105 L 120 105 L 140 220 L 60 220 Z" fill="url(#dress-gradient-female)" />
                
                {/* Arms */}
                <path d="M 80 110 C 60 130, 50 170, 60 190 L 65 190 C 65 160, 75 130, 80 115 Z" fill="url(#skin-gradient-female)" />
                <path d="M 120 110 C 140 130, 150 170, 140 190 L 135 190 C 135 160, 125 130, 120 115 Z" fill="url(#skin-gradient-female)" />

                {/* Legs */}
                <rect x="75" y="220" width="20" height="70" fill="url(#skin-gradient-female)" />
                <rect x="105" y="220" width="20" height="70" fill="url(#skin-gradient-female)" />

                {/* Feet */}
                <ellipse cx="85" cy="290" rx="15" ry="7" fill="#f06292" />
                <ellipse cx="115" cy="290" rx="15" ry="7" fill="#f06292" />
            </g>
        </svg>
    );
}