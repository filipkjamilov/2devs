type Props = { first?: string; second?: string };

/** The 2devs symbol as a decorative drawing in any two colors. */
export function Chevrons({ first = "var(--carbon)", second = "var(--ember)" }: Props) {
  return (
    <svg viewBox="4 4 92 92" aria-hidden="true" fill="none" strokeWidth="15" strokeLinecap="square">
      <path d="M16.5 24l24 26-24 26" stroke={first} />
      <path d="M52.5 24l24 26-24 26" stroke={second} />
    </svg>
  );
}
