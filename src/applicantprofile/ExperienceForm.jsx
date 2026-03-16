import React, { useState } from "react";

function ExperienceForm() {

  const [experience, setExperience] = useState([{ company: "", role: "" }]);

  const addExperience = () => {
    setExperience([...experience, { company: "", role: "" }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...experience];
    updated[index][field] = value;
    setExperience(updated);
  };

  return (
    <div>
      <h3>Work Experience</h3>

      {experience.map((exp, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Company Name"
            onChange={(e) => handleChange(index, "company", e.target.value)}
          />

          <br /><br />

          <input
            type="text"
            placeholder="Role"
            onChange={(e) => handleChange(index, "role", e.target.value)}
          />

          <br /><br />
        </div>
      ))}

      <button onClick={addExperience}>+ Add Experience</button>

      <br /><br />
    </div>
  );
}

export default ExperienceForm;