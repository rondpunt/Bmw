const NoahLogo = ({ size = 120, ring = true }) => {
  return (
    <div
      className={`noah-logo-wrap logo-pulse ${ring ? "with-ring" : ""}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <div className="noah-logo-gradient noah-logo-circle">
        <svg viewBox="0 0 120 120" className="noah-logo-svg" fill="none" aria-hidden="true">
          <path
            d="M18 74 C30 62, 44 88, 58 72 C72 56, 86 78, 102 68"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M12 54 C26 42, 40 64, 56 52 C70 42, 88 58, 106 48"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M20 92 C36 82, 52 104, 72 86 C86 74, 96 82, 104 78"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default NoahLogo;
