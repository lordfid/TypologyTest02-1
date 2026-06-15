type ThemeToggleProps = {
  theme: 'light' | 'dark';
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button className="ghostBtn smallBtn" type="button" onClick={onToggle}>
      {theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
    </button>
  );
}
