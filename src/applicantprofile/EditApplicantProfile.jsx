import React, { useState } from "react";

// Edit Applicant Profile Module

function EditApplicantProfile() {

  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("9876543210");

  const handleUpdate = () => {
    alert("Profile Updated Successfully!");

    console.log("Updated Profile:", {
      name,
      email,
      phone
    });
  };

  return (
    <div>
      <h2>Edit Applicant Profile</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name"
      />

      <br /><br />

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <br /><br />

      <input
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone Number"
      />

      <br /><br />

      <button onClick={handleUpdate}>Update Profile</button>

    </div>
  );
}

export default EditApplicantProfile;