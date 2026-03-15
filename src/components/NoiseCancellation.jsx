import React, { useState } from 'react';

const NoiseCancellation = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5001/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (error) {
      console.error("Upload Error:", error);
      alert("Error processing audio. Is the Noise Cancellation API running on port 5001?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="noise-cancel-ui">
      <p style={{marginBottom: '1.5rem', opacity: 0.9}}>
        Upload a recording of ocean noise (e.g., ship engine sounds) to see how our digital cancellation filter can reduce its impact.
      </p>
      
      <div className="upload-zone">
        <input type="file" accept="audio/*" onChange={handleFileChange} id="audio-input" hidden />
        <label htmlFor="audio-input" className="file-label">
          {file ? file.name : "Select Audio File"}
        </label>
        
        <button 
          className="process-btn" 
          onClick={handleUpload} 
          disabled={!file || loading}
        >
          {loading ? "Processing..." : "Process Audio"}
        </button>
      </div>

      {result && (
        <div className="result-zone" style={{marginTop: '2rem', animation: 'fadeIn 0.5s ease-out'}}>
          <h4 style={{marginBottom: '1rem', color: '#00ffff'}}>Results</h4>
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            <div>
              <p style={{fontSize: '0.9rem', marginBottom: '0.5rem'}}>Filtered Audio:</p>
              <audio controls src={result.url} style={{width: '100%'}} />
            </div>
            <p style={{fontSize: '0.9rem', opacity: 0.8}}>
              The filter has been applied to remove high-frequency mechanical noise, simulating a quieter ocean environment.
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        .noise-cancel-ui {
          display: flex;
          flex-direction: column;
        }
        .upload-zone {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .file-label {
          background: rgba(255, 255, 255, 0.05);
          border: 1px dashed rgba(255, 255, 255, 0.3);
          padding: 1.5rem;
          border-radius: 12px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s;
        }
        .file-label:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: #00ffff;
        }
        .process-btn {
          background: #0088cc;
          color: white;
          border: none;
          padding: 0.8rem;
          border-radius: 20px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }
        .process-btn:hover:not(:disabled) {
          background: #00bbff;
          transform: scale(1.02);
        }
        .process-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default NoiseCancellation;
