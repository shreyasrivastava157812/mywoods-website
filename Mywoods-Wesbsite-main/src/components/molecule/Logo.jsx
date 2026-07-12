import React from 'react';

function Logo({ light = false }) {
  return (
    <div className="logo-container" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <svg
        className="logo-icon-svg"
        width="38"
        height="38"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Simple brown trunk (Accent Brown: #6D4C41) */}
        <path d="M46 65 H54 V90 H46 Z" fill="#6D4C41" />
        
        {/* Stylized tree canopy made of elegant green leaves */}
        <circle cx="50" cy="38" r="20" fill="#2E7D32" />
        <circle cx="36" cy="52" r="16" fill="#81C784" />
        <circle cx="64" cy="52" r="16" fill="#2E7D32" />
        
        {/* Accent details inside leaf shapes */}
        <path d="M50 22 C43 30 43 46 50 46 C57 46 57 30 50 22 Z" fill="#81C784" opacity="0.9" />
        <path d="M36 40 C31 46 31 58 36 58 C41 58 41 46 36 40 Z" fill="#FFFFFF" opacity="0.5" />
        <path d="M64 40 C59 46 59 58 64 58 C69 58 69 46 64 40 Z" fill="#81C784" opacity="0.7" />
      </svg>
      <span
        className="logo-text"
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.45rem",
          fontWeight: "800",
          color: light ? "#FFFFFF" : "#2B2B2B",
          letterSpacing: "-0.5px",
          lineHeight: "1",
          whiteSpace: "nowrap"
        }}
      >
        The Canopy Concept
      </span>
    </div>
  );
}

export default Logo;
