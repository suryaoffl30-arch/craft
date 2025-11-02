export default function MaleCharacter(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 150 200"
            width="150"
            height="200"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {/* Head */}
            <circle cx="75" cy="40" r="25" fill="#f0c8a0" />
            {/* Eyes */}
            <circle cx="65" cy="38" r="3" fill="black" />
            <circle cx="85" cy="38" r="3" fill="black" />
            {/* Mouth */}
            <path d="M 70 48 Q 75 55 80 48" stroke="black" fill="none" strokeWidth="1" />
            {/* Hair */}
            <path d="M 50 20 Q 75 10 100 20 L 100 30 L 50 30 Z" fill="#3d2c1c" />
            {/* Body */}
            <path d="M 55 70 L 95 70 L 95 130 L 55 130 Z" fill="#3b5998" />
            {/* Arms */}
            <rect x="40" y="70" width="15" height="60" rx="5" fill="#f0c8a0" />
            <rect x="95" y="70" width="15" height="60" rx="5" fill="#f0c8a0" />
            {/* Legs */}
            <rect x="55" y="130" width="20" height="60" fill="#222222" />
            <rect x="75" y="130" width="20" height="60" fill="#222222" />
            {/* Feet */}
            <ellipse cx="65" cy="190" rx="12" ry="5" fill="#444444" />
            <ellipse cx="85" cy="190" rx="12" ry="5" fill="#444444" />
        </svg>
    );
}
    