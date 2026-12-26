export default function Header({ theme, onToggleTheme }) {
  return (
    <header>
      <div className="wrap">
        <a className="brand" href="#home">SkillSwap</a>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#skills">Skills</a>
          <a href="#join">Post a swap</a>
          <button type="button" className="theme" onClick={onToggleTheme}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </nav>
      </div>
    </header>
  );
}
