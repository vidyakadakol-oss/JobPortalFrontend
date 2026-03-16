import React from "react";
import ApplicantProfile from "./applicantprofile/ApplicantProfile";
import EditApplicantProfile from "./applicantprofile/EditApplicantProfile";

function App() {
  return (
    <div>

      <h1>Job Portal Application</h1>

      <ApplicantProfile />

      <hr />

      <EditApplicantProfile />

    </div>
  );
}

export default App;