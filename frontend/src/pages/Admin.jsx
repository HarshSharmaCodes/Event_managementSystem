import { useState } from "react";

const Admin = () => {
  const [membershipNumber, setMembershipNumber] = useState("");
  const [duration, setDuration] = useState("6_months");

  const token = localStorage.getItem("token");

  const addMembership = async () => {
    if (!membershipNumber) {
      alert("Membership Number is mandatory");
      return;
    }

    const res = await fetch("http://localhost:5000/api/admin/membership", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ membershipNumber, duration }),
    });

    const data = await res.json();
    alert(data.message);
  };

  const updateMembership = async () => {
    if (!membershipNumber) {
      alert("Membership Number is mandatory");
      return;
    }

    const res = await fetch(
      `http://localhost:5000/api/admin/membership/${membershipNumber}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ duration }),
      }
    );

    const data = await res.json();
    alert(data.message);
  };

  const cancelMembership = async () => {
    const res = await fetch(
      `http://localhost:5000/api/admin/membership/cancel/${membershipNumber}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div>
      <h2>Maintenance Menu (Admin Only)</h2>

      <input
        placeholder="Membership Number"
        value={membershipNumber}
        onChange={(e) => setMembershipNumber(e.target.value)}
      />

      <h4>Membership Duration</h4>

      <label>
        <input
          type="radio"
          value="6_months"
          checked={duration === "6_months"}
          onChange={(e) => setDuration(e.target.value)}
        />
        6 Months
      </label>

      <br />

      <label>
        <input
          type="radio"
          value="1_year"
          onChange={(e) => setDuration(e.target.value)}
        />
        1 Year
      </label>

      <br />

      <label>
        <input
          type="radio"
          value="2_years"
          onChange={(e) => setDuration(e.target.value)}
        />
        2 Years
      </label>

      <br /><br />

      <button onClick={addMembership}>Add Membership</button>
      <button onClick={updateMembership}>Update / Extend</button>
      <button onClick={cancelMembership}>Cancel Membership</button>
    </div>
  );
};

export default Admin;