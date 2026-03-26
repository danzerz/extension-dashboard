function ToggleTheme({ isDark, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        border: "none",
        cursor: "pointer",
        outline: "none",
        boxShadow: "none",
        background: "transparent",
      }}
    >
      {isDark ? (
        <img
          src="/assets/images/icon-sun.svg"
          style={{
            padding: "0.3rem",

            borderRadius: "20%",
            background: "linear-gradient(180deg, #040918 0%, #091540 100%)",
          }}
        />
      ) : (
        <img
          src="/assets/images/icon-moon.svg"
          style={{
            padding: "0.3rem",
            borderRadius: "20%",
          }}
        />
      )}
    </button>
  );
}
export default ToggleTheme;
