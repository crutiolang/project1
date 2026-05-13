import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
      })
      .catch(err => {
        setMessage("Backend NOT connected");
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h1>Frontend Backend Test</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;