function Button({ text, onClick, isActive }) {
  return (
    <button className={`btn ${isActive ? "clicked" : ""}`} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
