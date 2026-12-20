// The delivery rider on his scooter, drawn in code (SVG), no image files.
// bare: leave out the pale blob and the ground shadow (for the promo banner).
// Any other props (x, y, width, height) go on the <svg>, so it can sit inside another SVG (the tracking map).
export default function Rider({ className = "", bare = false, ...rest }) {
  return (
    <svg viewBox="0 0 170 180" className={className} aria-hidden="true" {...rest}>
      {!bare && (
        <>
        {/* blob */}
        <path d="M58 33 C70 22 92 30 104 40 C120 52 140 60 148 80 C155 100 150 128 136 142 C118 156 80 156 52 150 C30 146 14 130 16 110 C18 96 34 92 40 80 C46 66 48 42 58 33 Z" fill="#dcee9b"/>
        {/* ground shadow */}
        <ellipse cx="94" cy="167" rx="50" ry="3" fill="#c9d6a2"/>
        </>
      )}
      {/* rear wheel */}
      <circle cx="52" cy="150" r="17" fill="#1c1a17"/>
      <circle cx="52" cy="150" r="10" fill="#6e6f6a"/>
      <circle cx="52" cy="150" r="5" fill="#8a8b85"/>
      {/* front wheel */}
      <circle cx="134" cy="150" r="17" fill="#1c1a17"/>
      <circle cx="134" cy="150" r="10" fill="#6e6f6a"/>
      <circle cx="134" cy="150" r="5" fill="#8a8b85"/>
      {/* delivery box */}
      <rect x="13" y="62" width="42" height="36" rx="3" fill="#4f7a22"/>
      <path d="M13 65 a3 3 0 0 1 3 -3 h16 v36 h-16 a3 3 0 0 1 -3 -3 z" fill="#5d8a2a"/>
      <rect x="40" y="62" width="15" height="36" fill="#3f6419"/>
      {/* seat */}
      <rect x="36" y="97" width="30" height="5" rx="2" fill="#6b4124"/>
      {/* rear body */}
      <path d="M27 140 C24 124 28 108 40 102 L72 101 C80 112 82 128 78 140 Z" fill="#4f7a22"/>
      <path d="M27 140 C26 132 27 124 30 118 L74 120 C76 128 78 134 78 140 Z" fill="#3f6419" opacity=".55"/>
      <path d="M34 112 C32 120 33 128 36 134 M41 110 C39 118 40 126 43 132 M48 109 C46 117 47 125 50 131" stroke="#2f4c13" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <path d="M25 141 H80 V144 H25 Z" fill="#a6cc62"/>
      {/* floorboard */}
      <path d="M74 136 L104 134 L104 142 L74 144 Z" fill="#3f6419"/>
      {/* pants */}
      <path d="M60 92 L92 94 C97 96 98 102 96 108 L95 134 L86 134 L86 106 L62 104 Z" fill="#19161c"/>
      <path d="M84 132 H98 C101 132 102 136 99 137 H84 Z" fill="#2a2622"/>
      {/* front leg shield + steering */}
      <path d="M112 58 L118 86" stroke="#3f6419" strokeWidth="4" strokeLinecap="round"/>
      <path d="M94 88 C98 80 112 78 122 80 C132 86 136 100 140 112 C144 124 152 128 156 132 L156 136 C140 140 118 142 98 146 L94 138 C102 132 104 120 100 106 Z" fill="#4f7a22"/>
      <path d="M94 88 C98 80 112 78 122 80 C116 86 110 98 108 112 C106 124 104 136 98 146 L94 138 C102 132 104 120 100 106 Z" fill="#5d8a2a"/>
      <path d="M120 128 C132 124 148 126 157 132 L157 136 C146 133 130 132 118 136 Z" fill="#3f6419"/>
      {/* light edge */}
      <path d="M95 89 C99 82 111 80 121 81" stroke="#a6cc62" strokeWidth="1.2" fill="none"/>
      {/* headlights */}
      <ellipse cx="117" cy="70" rx="6" ry="7" fill="#c9dcd9" stroke="#3f6419" strokeWidth="1.5"/>
      <path d="M114 66 l6 7 M113 70 l5 5" stroke="#9db8b4" strokeWidth="1"/>
      <ellipse cx="134" cy="104" rx="8" ry="5" fill="#c9dcd9" stroke="#3f6419" strokeWidth="1.2"/>
      <path d="M129 102 l6 5 M133 100 l6 5" stroke="#9db8b4" strokeWidth="1"/>
      {/* mirror */}
      <path d="M120 64 L130 56" stroke="#8a8b85" strokeWidth="1.5"/>
      <circle cx="132" cy="54" r="5" fill="#a9aaa4"/>
      {/* torso (leaning forward) */}
      <path d="M58 52 C62 44 78 42 90 46 C100 52 104 64 102 78 L98 96 L58 96 C54 82 53 64 58 52 Z" fill="#4b7322"/>
      <path d="M58 52 C62 45 70 43 76 44 C70 58 68 78 72 96 L58 96 C54 82 53 64 58 52 Z" fill="#2f4c13"/>
      <path d="M77 45 L88 46 L86 54 L80 55 Z" fill="#2f4c13"/>
      <circle cx="88" cy="57" r="5.5" fill="#a9aaa4"/>
      {/* far arm to the handlebar */}
      <path d="M96 56 C106 62 116 66 127 66 L127 71 C112 72 100 70 92 64 Z" fill="#4b7322"/>
      {/* near arm */}
      <path d="M60 54 C56 64 60 76 70 79 L94 77 L94 69 L74 68 C72 62 72 56 70 50 Z" fill="#355a16"/>
      <path d="M92 68 C99 67 104 69 104 73 C104 77 98 78 92 77 Z" fill="#f7b98e"/>
      <path d="M126 66 C131 65 135 66 135 69 C135 72 131 73 126 72 Z" fill="#f7b98e"/>
      <path d="M133 64 l2 8" stroke="#19161c" strokeWidth="1.8" strokeLinecap="round"/>
      {/* face */}
      <path d="M82 23 H97 V36 C97 40 94 42 90 42 H82 Z" fill="#fcc299"/>
      {/* helmet */}
      <path d="M65 24 C65 11 74 5 84 5 C95 5 101 12 101 22 L82 22 L82 43 C72 43 65 35 65 24 Z" fill="#4b7322"/>
      <path d="M68 16 C70 10 77 6 84 6 C80 12 77 20 77 28 C77 35 79 40 82 43 C73 43 66 34 68 16 Z" fill="#3a5e18"/>
      <path d="M70 18 C75 20 78 27 75 35" stroke="#2f4c13" strokeWidth="1.8" fill="none"/>
      <path d="M80 20 H103 C104.5 20 104.5 23.5 102.5 23.5 H80 Z" fill="#111"/>
      <path d="M66 24 C66 30 69 36 74 40" stroke="#6c9a35" strokeWidth="1" fill="none"/>
    </svg>
  );
}
