import { useEffect, useState } from "react";

const useLocation_Fetch = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);
  useEffect(() => {
    console.log(error); // Check if there is any error message.
  }, [error]);
  
  

  if (navigator.geolocation) {
    console.log("Geolocation is supported",navigator.geolocation);
  } else {
    console.log("Geolocation is not supported by this browser.");
  }
  
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Latitude:", latitude, "Longitude:", longitude); // Log the actual coordinates
          setLocation({ latitude, longitude });
        },
        (err) => {
          console.log("Error:", err.message); // Log any errors
          setError(err.message);
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);
  

  return { location, error }; // Return both location and error for use in components.
};

export default useLocation_Fetch;
