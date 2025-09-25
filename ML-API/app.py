from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)

# Load ML models
diabetes_model = pickle.load(open("models/diabetes_model.pkl", "rb"))
heart_model = pickle.load(open("models/heart_model.pkl", "rb"))

@app.route("/")
def home():
    return {"message": "Health Prediction API is running 🚀"}
  
@app.route('/model-info')
def model_info():
    return {
        "disease": "Diabetes and Heart Disease",
        "model": "RandomForestClassifier",
        "accuracy": 0.9853
    }

# Diabetes Prediction API
@app.route("/predict/diabetes", methods=["POST"])
def predict_diabetes():
    data = request.get_json()

    # Convert values to numpy array
    features = np.array(list(data.values())).reshape(1, -1)
    prediction = diabetes_model.predict(features)[0]
    probability = diabetes_model.predict_proba(features)[0][prediction]

    return jsonify({
        "disease": "Diabetes",
        "prediction": "High Risk" if prediction == 1 else "No Risk",
        "probability": float(probability)
    })

# Heart Disease Prediction API
@app.route("/predict/heart", methods=["POST"])
def predict_heart():
    data = request.get_json()

    features = np.array(list(data.values())).reshape(1, -1)
    prediction = heart_model.predict(features)[0]
    probability = heart_model.predict_proba(features)[0][prediction]

    return jsonify({
        "disease": "Heart Disease",
        "prediction": "High Risk" if prediction == 1 else "No Risk",
        "probability": float(probability)
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
