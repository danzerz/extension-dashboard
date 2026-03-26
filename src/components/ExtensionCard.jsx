import ToggleSwitch from "./ToggleSwitch";
import Button from "./Button";

function ExtensionCard({
  logo,
  name,
  description,
  isActive,
  onToggle,
  onRemove,
}) {
  return (
    <div className="card">
      <div className="card-info">
        <img src={logo} alt={`${name} logo`} />
        <h3>{name}</h3>
        <p>{description}</p>
      </div>

      <div className="card-bottom">
        <Button text="Remove" onClick={onRemove} />
        <ToggleSwitch isActive={isActive} onToggle={onToggle} />
      </div>
    </div>
  );
}

export default ExtensionCard;
