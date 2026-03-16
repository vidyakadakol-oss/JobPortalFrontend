import React, { useState } from "react";

function SkillsForm() {

  const [skills, setSkills] = useState([""]);

  const addSkill = () => {
    setSkills([...skills, ""]);
  };

  const handleChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  return (
    <div>
      <h3>Skills</h3>

      {skills.map((skill, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Enter Skill"
            value={skill}
            onChange={(e) => handleChange(index, e.target.value)}
          />
        </div>
      ))}

      <br />

      <button onClick={addSkill}>+ Add Skill</button>

      <br /><br />
    </div>
  );
}

export default SkillsForm;