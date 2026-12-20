// The rider on the login page: facing you, waving, holding up the app. Drawn in code (SVG), no image files.
export default function RiderWave({ className = "" }) {
  return (
    <svg viewBox="0 0 780 804" className={className} aria-hidden="true">
      {/* pale blob */}
      <path d="M140 640 C95 600 95 470 150 420 C180 390 200 330 215 270 C240 190 330 160 400 175 C470 130 560 140 575 200 C630 220 650 280 640 330 C720 360 770 450 750 520 C780 600 760 690 700 720 C640 770 520 765 470 750 C400 772 300 762 250 730 C180 722 150 690 140 640 Z" fill="#dcedab"/>
      {/* sparkles round the phone */}
      <g fill="#e9f5cf"><circle cx="135" cy="110" r="9"/><circle cx="40" cy="135" r="5"/><circle cx="22" cy="268" r="6"/><circle cx="185" cy="215" r="5"/><circle cx="175" cy="130" r="6"/></g>
      <g fill="#b9dd74"><rect x="160" y="160" width="12" height="12" rx="2" transform="rotate(20 166 166)"/><circle cx="60" cy="120" r="4"/><circle cx="42" cy="285" r="10" fill="none" stroke="#b9dd74" strokeWidth="3"/></g>
      {/* rear wheel */}
      <ellipse cx="585" cy="745" rx="72" ry="60" fill="#262220"/>
      <ellipse cx="575" cy="755" rx="38" ry="42" fill="#6d6d69"/>
      {/* delivery box */}
      <path d="M600 330 Q600 318 612 318 L762 322 Q775 323 775 336 L772 482 Q772 494 760 494 L612 492 Q600 492 600 480 Z" fill="#4d7a24"/>
      <path d="M600 330 Q600 318 612 318 L628 318 L626 492 L612 492 Q600 492 600 480 Z" fill="#3c6219"/>
      <path d="M628 320 L762 322" stroke="#6fa043" strokeWidth="4"/>
      <g fill="none" stroke="#7aa94b" strokeWidth="5" strokeLinecap="round">
      <circle cx="722" cy="352" r="11"/><circle cx="745" cy="410" r="10"/><rect x="655" y="360" width="20" height="20" rx="4"/><rect x="640" y="440" width="20" height="20" rx="4"/>
      <path d="M700 395 a12 12 0 1 1 1 0 M701 407 v35 M701 425 h10 M701 436 h8"/>
      </g>
      {/* rear body */}
      <path d="M470 528 C520 512 640 510 700 520 C722 540 728 610 712 690 C705 712 690 720 670 720 L470 722 C455 690 455 560 470 528 Z" fill="#4f7a22"/>
      <path d="M470 640 C540 650 640 640 718 620 C716 650 714 670 710 690 C705 712 690 720 670 720 L470 722 C462 700 460 670 470 640 Z" fill="#3e6219"/>
      <path d="M560 560 C575 585 580 610 575 640 M595 556 C612 582 616 608 612 638 M630 554 C648 580 652 606 648 636" fill="none" stroke="#2f4c13" strokeWidth="7" strokeLinecap="round"/>
      <path d="M690 600 L760 602" stroke="#a6cc62" strokeWidth="5" strokeLinecap="round"/>
      {/* seat */}
      <path d="M470 505 C520 492 620 492 668 500 C672 512 668 522 660 524 L470 528 Z" fill="#5b3a1e"/>
      {/* trousers */}
      <path d="M378 448 C430 440 520 450 560 478 C575 500 560 520 530 522 L450 520 L458 660 L396 668 C384 600 370 540 378 448 Z" fill="#1d1a1c"/>
      <path d="M394 660 L462 656 C480 660 484 680 468 686 L398 690 Z" fill="#2c2621"/>
      {/* arm reaching up with the phone */}
      <path d="M345 285 C300 300 200 300 150 262 L128 235 L100 268 C160 330 290 350 360 335 Z" fill="#3f6419"/>
      <path d="M128 228 C110 226 92 236 90 252 C88 270 102 284 122 282 C140 278 150 262 146 246 Z" fill="#f6bd94"/>
      <g transform="rotate(-12 110 200)">
      <rect x="78" y="140" width="70" height="118" rx="12" fill="#2c3a2a"/>
      <rect x="84" y="148" width="58" height="102" rx="8" fill="#cfe9df"/>
      <circle cx="113" cy="186" r="13" fill="none" stroke="#4b7322" strokeWidth="7"/>
      <path d="M113 199 v34 M113 216 h10 M113 227 h8" stroke="#4b7322" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <path d="M96 236 C90 250 92 262 100 266" stroke="#e7a77d" strokeWidth="5" fill="none" strokeLinecap="round"/>
      {/* torso */}
      <path d="M320 268 C350 245 420 236 470 238 C520 240 556 258 566 290 C576 340 572 420 556 482 C500 494 420 492 372 480 C348 420 330 330 320 268 Z" fill="#4b7322"/>
      <path d="M430 262 C470 262 520 270 548 300 C556 360 552 430 540 480 C500 488 460 488 430 484 C422 410 420 330 430 262 Z" fill="#5d8a2a"/>
      <path d="M320 268 C350 245 380 240 400 240 C380 300 372 400 380 482 L372 480 C348 420 330 330 320 268 Z" fill="#355a16"/>
      {/* collar and shirt */}
      <path d="M395 236 L470 236 L450 280 L432 262 L414 282 Z" fill="#1d1a1c"/>
      <path d="M388 232 L416 286 L404 292 L378 246 Z M478 232 L450 286 L462 292 L490 246 Z" fill="#2f4c13"/>
      {/* waving arm */}
      <path d="M520 270 C560 280 600 300 612 330 C622 300 626 270 628 240 L660 246 C664 290 652 350 622 372 C590 390 548 350 520 330 Z" fill="#3f6419"/>
      <path d="M620 240 C612 214 614 190 624 186 C630 184 634 196 636 206 L640 172 C642 164 652 164 654 172 L654 200 L662 176 C665 168 676 170 674 180 L668 206 L680 190 C686 184 694 190 690 198 L672 232 C664 250 640 256 620 240 Z" fill="#f6bd94"/>
      {/* front shield (leg guard) */}
      <path d="M140 432 C180 404 300 398 372 410 C392 470 390 560 370 640 C362 680 350 706 330 718 L250 722 C200 700 150 650 130 600 C112 540 120 470 140 432 Z" fill="#4f7a22"/>
      <path d="M140 432 C170 416 220 410 250 410 C226 470 222 560 236 640 C242 680 250 706 262 720 L250 722 C200 700 150 650 130 600 C112 540 120 470 140 432 Z" fill="#5d8a2a"/>
      <path d="M142 432 C180 410 260 404 300 408" stroke="#a6cc62" strokeWidth="4" fill="none"/>
      {/* front wheel */}
      <ellipse cx="178" cy="738" rx="84" ry="68" fill="#262220"/>
      <ellipse cx="192" cy="748" rx="44" ry="50" fill="#6d6d69"/>
      {/* front fender */}
      <path d="M60 640 C80 600 170 590 260 600 C300 606 330 640 340 680 L300 690 C280 660 240 640 180 640 C130 642 90 660 66 668 Z" fill="#4f7a22"/>
      <path d="M60 640 C80 612 130 600 180 600 C150 612 110 640 66 668 Z" fill="#5d8a2a"/>
      {/* lower headlight */}
      <ellipse cx="180" cy="522" rx="40" ry="30" fill="#cfe2dd" stroke="#3e6219" strokeWidth="5"/>
      <path d="M160 512 l28 20 M168 504 l26 20" stroke="#a5c3bd" strokeWidth="4"/>
      {/* handlebar */}
      <path d="M175 338 L415 392" stroke="#1d1a1c" strokeWidth="16" strokeLinecap="round"/>
      <path d="M245 300 L270 350" stroke="#3e6219" strokeWidth="12"/>
      {/* upper headlight */}
      <circle cx="262" cy="355" r="36" fill="#cfe2dd" stroke="#3e6219" strokeWidth="6"/>
      <path d="M240 340 l34 26 M248 330 l32 26" stroke="#a5c3bd" strokeWidth="4"/>
      {/* mirrors */}
      <path d="M190 300 L215 340 M408 300 L400 360" stroke="#8a8b85" strokeWidth="6"/>
      <circle cx="186" cy="282" r="26" fill="#a6a7a1"/>
      <circle cx="410" cy="290" r="23" fill="#a6a7a1"/>
      {/* face (turned a little to his right) */}
      <path d="M360 132 C360 110 378 104 404 104 C430 104 452 114 456 140 L458 190 C452 216 432 230 408 230 C382 228 364 204 362 170 Z" fill="#f8c7a0"/>
      <path d="M362 170 C366 196 382 220 408 228 C390 214 378 196 374 170 Z" fill="#eab08a"/>
      <circle cx="386" cy="164" r="5" fill="#2a1d14"/>
      <circle cx="422" cy="164" r="5" fill="#2a1d14"/>
      <path d="M378 150 q8 -6 16 0 M414 150 q8 -6 16 0" stroke="#7a4a2e" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M384 188 C394 206 422 206 432 188 Z" fill="#ffffff" stroke="#7a3b22" strokeWidth="3" strokeLinejoin="round"/>
      {/* helmet */}
      <path d="M350 128 C348 80 388 52 436 54 C494 56 528 100 526 152 C524 196 502 226 458 234 C462 196 464 150 452 124 Z" fill="#4b7322"/>
      <path d="M458 234 C502 226 524 196 526 152 C526 120 516 96 500 80 C512 124 506 190 458 234 Z" fill="#3a5e18"/>
      <path d="M378 70 C408 56 450 56 476 68" stroke="#6c9a35" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M494 98 C506 132 506 170 490 204" stroke="#2f4c13" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M452 124 C462 150 462 196 458 234" stroke="#2f4c13" strokeWidth="4" fill="none"/>
      {/* visor */}
      <path d="M340 120 C372 108 424 108 458 118 L460 136 C424 128 374 130 342 140 Z" fill="#1f2418"/>
    </svg>
  );
}
