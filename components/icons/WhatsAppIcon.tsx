type WhatsAppIconProps = {
  className?: string;
};

export const WhatsAppIcon = ({ className }: WhatsAppIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.5 20.5l4.4-1.3A8.4 8.4 0 1 0 12 3.5Z"
      stroke="currentColor"
      strokeWidth={1.4}
    />
    <path
      d="M8.7 8.6c.2-.5.5-.5.7-.5h.5c.2 0 .4 0 .5.4.2.5.6 1.5.6 1.6.1.1.1.3 0 .4-.1.2-.1.3-.3.5s-.3.3-.1.6c.2.3.8 1.2 1.7 1.9 1.1.9 1.9 1.2 2.2 1.3.2.1.4.1.5-.1.2-.2.6-.7.8-.9.2-.2.3-.2.5-.1s1.4.7 1.7.8c.2.1.4.2.4.3.1.2.1.9-.2 1.6-.3.7-1.6 1.4-2.2 1.4-.6 0-1.3.1-4.2-1.1-3.5-1.5-5.7-5.1-5.9-5.3-.2-.2-1.4-1.8-1.4-3.4 0-1.6.9-2.4 1.2-2.7Z"
      fill="currentColor"
    />
  </svg>
);
