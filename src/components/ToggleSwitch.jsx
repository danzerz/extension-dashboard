function ToggleSwitch({ isActive, onToggle }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={isActive} onChange={onToggle} />
      <span className="slider"></span>
    </label>
  );
}

export default ToggleSwitch;
