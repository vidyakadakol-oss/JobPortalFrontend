import React, { useState } from "react";
import ProfileForm from "./ProfileForm";
import EducationForm from "./EducationForm";
import SkillsForm from "./SkillsForm";
import ExperienceForm from "./ExperienceForm";

function ApplicantProfile() {

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    alert("Applicant Profile Saved Successfully!");
    console.log("Profile Saved");
    setSaved(true);
  };

  return (
    <div>

      <h2>Applicant Profile</h2>

      <ProfileForm />
      <EducationForm />
      <SkillsForm />
      <ExperienceForm />

      <br />

      <button onClick={handleSave}>
        Save Profile
      </button>

      {saved && (
        <div>
          <h3>Profile Saved Successfully ✅</h3>
          <p>Your profile information has been recorded.</p>
        </div>
      )}

    </div>
  );
}

export default ApplicantProfile;