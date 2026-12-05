export default function PasswordVisibilityToggle({ visible, onToggle, controls, showLabel = 'Show Password', hideLabel = 'Hide Password' }) {
  const label = visible ? hideLabel : showLabel;

  return (
    <button
      className="btn light passwordToggle"
      type="button"
      aria-controls={controls}
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {visible ? <>
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-2.1 2.9M6.1 6.1C3.8 8.2 3 12 3 12s3.5 7 9 7a9 9 0 0 0 4.2-1.1" />
          <path d="m3 3 18 18" />
        </> : <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>}
      </svg>
    </button>
  );
}
