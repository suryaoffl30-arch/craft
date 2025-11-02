export default function FemaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 150 200"
            width="150"
            height="200"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {/* Head */}
            <circle cx="75" cy="40" r="25" fill="#f2d5b1" />
            {/* Eyes */}
            <circle cx="65" cy="38" r="3" fill="black" />
            <circle cx="85" cy="38" r="3" fill="black" />
            {/* Mouth */}
            <path d="M 70 48 Q 75 52 80 48" stroke="black" fill="none" strokeWidth="1" />
            {/* Hair */}
            <path d="M 50 20 Q 75 -5 100 20 L 105 50 L 45 50 Z" fill="#6a3419" />
            <path d="M 50 20 C 30 40, 30 70, 55 80 L 75 70 L 50 50 Z" fill="#6a3419" />
            <path d="M 100 20 C 120 40, 120 70, 95 80 L 75 70 L 100 50 Z" fill="#6a3419" />
            {/* Body */}
            <path d="M 55 70 L 95 70 L 100 130 L 50 130 Z" fill="#e75480" />
            {/* Arms */}
            <rect x="40" y="70" width="15" height="50" rx="5" fill="#f2d5b1" />
            <rect x="95" y="70" width="15" height="50" rx="5" fill="#f2d5b1" />
            {/* Legs */}
            <rect x="55" y="130" width="20" height="60" fill="#4682b4" />
            <rect x="75" y="130" width="20" height="60" fill="#4682b4" />
            {/* Feet */}
            <ellipse cx="65" cy="190" rx="12" ry="5" fill="#333333" />
            <ellipse cx="85" cy="190" rx="12" ry="5" fill="#333333" />
        </svg>
    );
}
    