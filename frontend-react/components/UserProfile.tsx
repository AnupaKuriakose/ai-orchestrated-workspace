import React = require('react');

const { useState } = React;

// 1. Explicit Interface Export (Rule: react-ui-agent.md)
interface UserProfileProps {
  userId: string;
  initialName: string;
  onProfileUpdate: (newName: string) => void;
}

// 2. Presentation Component with local state tracking
const UserProfile: React.FC<UserProfileProps> = ({
  userId,
  initialName,
  onProfileUpdate,
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentName, setCurrentName] = useState<string>(initialName);

  const handleToggleEdit = (): void => {
    setIsEditing((prev) => !prev);
  };

  const handleSave = (): void => {
    onProfileUpdate(currentName);
    setIsEditing(false);
  };

  // Keyboard accessibility check for a11y standards
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggleEdit();
    }
  };

  return (
    <div className="profile-container" data-testid={`user-profile-${userId}`}>
      {isEditing ? (
        <div className="edit-state">
          <input
            type="text"
            value={currentName}
            onChange={(e) => setCurrentName(e.target.value)}
            className="border p-2 rounded"
            aria-label="Edit your username"
          />
          <button onClick={handleSave} className="ml-2 bg-blue-500 text-white p-2">
            Save Profile
          </button>
        </div>
      ) : (
        <div className="view-state flex items-center justify-between">
          <h2 className="text-xl font-bold">Welcome, {currentName}</h2>
          <button
            onClick={handleToggleEdit}
            onKeyDown={handleKeyDown}
            className="p-2 border"
            aria-expanded={isEditing}
            aria-label="Toggle edit form"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
