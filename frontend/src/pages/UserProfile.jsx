import { useEffect, useState } from "react";
import axios from "axios";

function UserProfile({ user, onBack , onProfileUpdate }) {

  const [profile, setProfile] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const userId = user?.id || 1; // example logged-in user

  // Fetch profile from backend
  useEffect(() => {
    axios
      .get(`http://localhost:8088/api/profile/${userId}`)
      .then((res) => {
        setProfile(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
    }, [userId]);

  // handle input change
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // save profile
  const handleSave = () => {

    axios
      .put("http://localhost:8088/api/profile/update", profile)
      .then((res) => {
          const updatedProfile = res.data;

          setProfile(updatedProfile);
          setIsEditing(false);

          if (onProfileUpdate) {
            onProfileUpdate(updatedProfile);
          }

         alert("Profile updated successfully");
        })
      .catch((err) => {
        console.log(err);
      });

  };

  return (

    <div style={{padding:"20px"}}>

        <button
         onClick={onBack}
          style={{ marginBottom: "15px", padding: "6px 12px" }}
        >
           Back to Dashboard
        </button>

        <h2>User Profile</h2>

      <div>

        <label>User ID</label>
        <br/>
        <input value={profile.userId || ""} disabled />

      </div>

      <br/>

      <div>

        <label>Name</label>
        <br/>
        <input
          name="name"
          value={profile.name || ""}
          onChange={handleChange}
          disabled={!isEditing}
        />

      </div>

      <br/>

      <div>

        <label>Email</label>
        <br/>
        <input
          name="email"
          value={profile.email || ""}
          onChange={handleChange}
          disabled={!isEditing}
        />

      </div>

      <br/>

      <div>

        <label>Phone</label>
        <br/>
        <input
          name="phone"
          value={profile.phone || ""}
          onChange={handleChange}
          disabled={!isEditing}
        />

      </div>

      <br/>

      {!isEditing ? (

        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>

      ) : (

        <button onClick={handleSave}>
          Save
        </button>

      )}

    </div>
  );
}

export default UserProfile;