import React from 'react';

const SampleBtn = () => {
 const API = "http://localhost:5000/auth/default";

  const fetchUser = async (url) => {
    try {
      const response = await fetch(url, {
        method: "POST", // must match Flask route
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log("Fetched DATA:", data);
    } catch (e) {
      console.error("Error fetching data:", e);
    }
  }

  const handleClick = () => {
    fetchUser(API);
  }

  return (
    <button onClick={handleClick}>
      Click me please
    </button>
  )
}

export default SampleBtn;
