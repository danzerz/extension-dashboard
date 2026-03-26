import ToggleTheme from "./ToggleTheme";

function Header({ isDark, toggleTheme }) {
  return (
    <header className="Header">
      <h2>
        <img className="logo" src="./assets/images/logo.svg" alt="logo" />
      </h2>
      <ToggleTheme isDark={isDark} toggleTheme={toggleTheme} />
    </header>
  );
}
export default Header;
