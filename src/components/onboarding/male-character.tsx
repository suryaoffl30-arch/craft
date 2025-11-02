export default function MaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 200 300" width="200" height="300" xmlns="http://www.w3.org/2000/svg" {...props}>
            <defs>
                <linearGradient id="skin-gradient-male" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e0ac69" />
                    <stop offset="100%" stopColor="#c68642" />
                </linearGradient>
                <linearGradient id="shirt-gradient-male" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4a90e2" />
                    <stop offset="100%" stopColor="#357ABD" />
                </linearGradient>
                <filter id="shadow-male" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                    <feOffset dx="2" dy="4" />
                    <feMerge>
                        <feMergeNode />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            
            <g style={{ filter: 'url(#shadow-male)' }}>
                {/* Head */}
                <circle cx="100" cy="70" r="35" fill="url(#skin-gradient-male)" />
                
                {/* Hair */}
                <path d="M 65 35 Q 100 20 135 35 L 140 60 C 120 50, 80 50, 60 60 Z" fill="#3B2A1A" />
                
                {/* Eyes */}
                <circle cx="85" cy="70" r="5" fill="white" />
                <circle cx="115" cy="70" r="5" fill="white" />
                <circle cx="85" cy="70" r="2.5" fill="#3B2A1A" />
                <circle cx="115" cy="70" r="2.5" fill="#3B2A1A" />
                
                {/* Eyebrows */}
                <path d="M 78 60 Q 85 57 92 60" stroke="#3B2A1A" fill="none" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M 108 60 Q 115 57 122 60" stroke="#3B2A1A" fill="none" strokeWidth="2.5" strokeLinecap="round"/>

                {/* Mouth */}
                <path d="M 92 88 Q 100 95 108 88" stroke="#A56A43" fill="none" strokeWidth="2" strokeLinecap="round" />

                {/* Body */}
                <path d="M 75 110 L 125 110 L 135 210 L 65 210 Z" fill="url(#shirt-gradient-male)" />

                {/* Arms */}
                <path d="M 75 115 C 55 135, 45 175, 55 195 L 60 195 C 60 165, 70 135, 75 120 Z" fill="url(#skin-gradient-male)" />
                <path d="M 125 115 C 145 135, 155 175, 145 195 L 140 195 C 140 165, 130 135, 125 120 Z" fill="url(#skin-gradient-male)" />

                {/* Legs */}
                <rect x="70" y="210" width="25" height="80" fill="#343a40" />
                <rect x="105" y="210" width="25" height="80" fill="#343a40" />

                {/* Feet */}
                <ellipse cx="82" cy="290" rx="18" ry="8" fill="#5a4d3e" />
                <ellipse cx="118" cy="290" rx="18" ry="8" fill="#5a4d3e" />
            </g>
        </svg>
    );
}