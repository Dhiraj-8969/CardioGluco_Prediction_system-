from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import pickle
import numpy as np
import datetime
import jwt


app = Flask(__name__)
CORS(app)

# -------------------- MongoDB Connection --------------------
try:
    client = MongoClient("mongodb://localhost:27017/")  # or your MongoDB Atlas URL
    db = client["health_prediction_db"]
    patients_collection = db["patient_results"]
    print("✅ MongoDB connected successfully")
except Exception as e:
    print("❌ MongoDB connection error:", e)

# -------------------- Load Models --------------------
diabetes_model = pickle.load(open("models/diabetes_model.pkl", "rb"))
heart_model = pickle.load(open("models/heart_model.pkl", "rb"))


@app.route("/")
def home():
    return {"message": "Health Prediction API is running 🚀"}


# -------------------- Prediction APIs --------------------
@app.route("/predict/diabetes", methods=["POST"])
def predict_diabetes():
    data = request.get_json()
    features = np.array(list(data.values())).reshape(1, -1)

    prediction = diabetes_model.predict(features)[0]
    probability = diabetes_model.predict_proba(features)[0][prediction]

    return jsonify({
        "disease": "Diabetes",
        "prediction": "High Risk" if prediction == 1 else "No Risk",
        "probability": float(probability)
    })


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


# -------------------- Store Patient Result (After Button Click) --------------------
@app.route("/save-result", methods=["POST"])
def save_result():
    data = request.get_json()

    result = {
        "patient_name": data.get("name"),
        "mobile": data.get("mobile"),
        "address": data.get("address"),
        "disease": data.get("disease"),
        "prediction": data.get("prediction"),
        "probability": data.get("probability"),
        "formData": data.get("formData"),
        "timestamp": datetime.datetime.now()
    }

    patients_collection.insert_one(result)

    return jsonify({"message": "Report sent to doctor successfully!", "saved": True})


# -------------------- Doctor Login --------------------
# Secret key for JWT (keep this safe, and use .env in production)
app.config['SECRET_KEY'] = '896911'

@app.route("/doctor-login", methods=["POST"])
def doctor_login():
    data = request.get_json()
    doctorId = data.get("doctorId")
    password = data.get("password")

    # ✅ Static credentials (replace with DB check later)
    if doctorId == "doctor123" and password == "doctor123":
        # ✅ Create JWT token valid for 12 hours
        token = jwt.encode(
            {
                "doctorId": doctorId,
                "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=12)
            },
            app.config["SECRET_KEY"],
            algorithm="HS256"
        )

        return jsonify({
            "success": True,
            "doctor": {"name": "Dr. John Doe", "doctorId": doctorId},
            "token": token
        }), 200

    else:
        return jsonify({"success": False, "message": "Invalid credentials"}), 401



# -------------------- Get All Stored Results --------------------
@app.route("/patients", methods=["GET"])
def get_all_patients():
    results = list(patients_collection.find({}, {"_id": 0}))
    return jsonify(results)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
