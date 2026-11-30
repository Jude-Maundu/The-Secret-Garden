import { getInitials } from "../data/teamData";

/** Renders a team member portrait image or an editorial initials placeholder. */
export default function PresenterAvatar({
  name,
  photo,
  className = "",
  showLabel = false,
  labelText = "PHOTO",
}) {
  if (photo) {
    return (
      <div className={`${className} has-photo`.trim()}>
        <img src={photo} alt={name} />
      </div>
    );
  }

  return (
    <div
      className={className}
      role="img"
      aria-label={`Portrait placeholder for ${name}`}
    >
      <span className="avatar-initials">{getInitials(name)}</span>
      {showLabel && <span className="presenter-photo-label">{labelText}</span>}
    </div>
  );
}
