import os
import numpy as np
import librosa
import soundfile as sf
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from scipy.signal import butter, lfilter

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'uploads'
RESULTS_FOLDER = 'results'

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULTS_FOLDER, exist_ok=True)

latest_result = {}

def butter_lowpass(cutoff, fs, order=5):
    nyq = 0.5 * fs
    normal_cutoff = cutoff / nyq
    b, a = butter(order, normal_cutoff, btype='low', analog=False)
    return b, a

def apply_filter(data, cutoff, fs, order=5):
    b, a = butter_lowpass(cutoff, fs, order=order)
    y = lfilter(b, a, data)
    return y

@app.route("/upload", methods=["POST"])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    try:
        y, sr = librosa.load(filepath)
        # Apply filter to simulate noise cancellation (low-pass filtering out high freq noise)
        y_filtered = apply_filter(y, 1500, sr) 
        
        filtered_filename = "filtered_" + file.filename
        filtered_path = os.path.join(RESULTS_FOLDER, filtered_filename)
        sf.write(filtered_path, y_filtered, sr)

        return jsonify({
            "message": "File processed", 
            "original": file.filename,
            "filename": filtered_filename,
            "url": f"http://localhost:5001/result/audio/{filtered_filename}"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/result/audio/<filename>")
def serve_audio(filename):
    return send_from_directory(RESULTS_FOLDER, filename)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
