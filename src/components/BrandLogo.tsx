interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-7 w-7' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16.5" stroke="#9E4F37" strokeWidth="1.25" />
      <circle cx="18" cy="18" r="13.5" stroke="#E4DDD4" strokeWidth="1" />
      <path
        d="M21.8 13.2C21.2 11.9 19.8 11.2 18.1 11.2C15.9 11.2 14.3 12.4 14.3 14.2C14.3 16.1 16.1 17 18.3 17.7C20.5 18.4 22.1 19.3 22.1 21.4C22.1 23.4 20.3 24.8 17.9 24.8C15.8 24.8 14.2 23.8 13.6 22.2"
        stroke="#251E1C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="24.2" cy="11.8" r="1.15" fill="#9E4F37" />
    </svg>
  );
}
