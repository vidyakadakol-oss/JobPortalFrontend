import React, { useState } from "react";

function EducationForm() {

  const [education, setEducation] = useState([{ degree: "", university: "" }]);

  const addEducation = () => {
    setEducation([...education, { degree: "", university: "" }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...education];
    updated[index][field] = value;
    setEducation(updated);
  };

  return (
    <div>
      <h3>Education</h3>

      {education.map((edu, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Degree"
            onChange={(e) => handleChange(index, "degree", e.target.value)}
          />

          <br /><br />

          <input
            type="text"
            placeholder="University"
            onChange={(e) => handleChange(index, "university", e.target.value)}
          />

          <br /><br />
        </div>
      ))}

      <button onClick={addEducation}>+ Add Education</button>

      <br /><br />
    </div>
  );
}

export default EducationForm;