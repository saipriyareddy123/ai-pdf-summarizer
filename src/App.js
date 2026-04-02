import "./App.css";
import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:7070/upload", {
        method: "POST",
        body: formData
      });

      const data = await response.text();
      setSummary(data);

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h2>AI PDF Summarizer</h2>

        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
        />

        <br />

        <button onClick={uploadFile}>
          Upload & Summarize
        </button>

        <h3>Summary:</h3>
        <p>{summary}</p>
      </div>
    </div>
  );
}

export default App;