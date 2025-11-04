import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import bgImage from "../assets/bgimage.jpg"; // 🖼️ Add a nice heart background image
import { AppContext } from "../context/AppContext";

const HeartDiseasePrediction = () => {
  const navigate = useNavigate();
  const { patient, setResult, url } = useContext(AppContext);
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    cp: "",
    trestbps: "",
    chol: "",
    fbs: "",
    restecg: "",
    thalach: "",
    exang: "",
    oldpeak: "",
    slope: "",
    ca: "",
    thal: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${url}/predict/heart`,
        formData
      );
      const result = response.data;
      setResult(result);
      navigate("/result");
    } catch (error) {
      console.error("Error during prediction:", error);
      alert("Prediction failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center py-10 px-5"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-transparent bg-opacity-90 shadow-2xl rounded-3xl p-10 w-full max-w-4xl">
        {/* 🧍 Patient Details */}
        {patient && (
          <div className="mb-8 p-5 border border-red-300 rounded-xl bg-red-50">
            <h2 className="text-2xl font-bold text-red-700 mb-3">
              Patient Details
            </h2>
            <p><span className="font-semibold">Name:</span> {patient.name}</p>
            <p><span className="font-semibold">Mobile:</span> {patient.mobile}</p>
            <p><span className="font-semibold">Address:</span> {patient.address}</p>
          </div>
        )}

        {/* ❤️ Heart Disease Form */}
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          Heart Disease Prediction
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Age */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter age (0-120 years)"
              min={0}
              max={120}
              required
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">Gender</label>
            <select
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="1">Male</option>
              <option value="0">Female</option>
            </select>
          </div>

          {/* Chest Pain Type */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Chest Pain Type
            </label>
            <select
              name="cp"
              value={formData.cp}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="0">Typical Angina</option>
              <option value="1">Atypical Angina</option>
              <option value="2">Non-anginal Pain</option>
              <option value="3">Asymptomatic</option>
            </select>
          </div>

          {/* Resting BP */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Resting Blood Pressure
            </label>
            <input
              type="number"
              name="trestbps"
              value={formData.trestbps}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="60–250 mmHg"
              min={60}
              max={250}
              required
            />
          </div>

          {/* Cholesterol */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Cholesterol
            </label>
            <input
              type="number"
              name="chol"
              value={formData.chol}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="100–600 mg/dL"
              min={100}
              max={600}
              required
            />
          </div>

          {/* Fasting Blood Sugar */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Fasting Blood Sugar
            </label>
            <select
              name="fbs"
              value={formData.fbs}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="1">&gt; 120 mg/dL (True)</option>
              <option value="0">≤ 120 mg/dL (False)</option>
            </select>
          </div>

          {/* Resting ECG */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Resting ECG
            </label>
            <select
              name="restecg"
              value={formData.restecg}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="0">Normal</option>
              <option value="1">ST-T Wave Abnormality</option>
              <option value="2">Left Ventricular Hypertrophy</option>
            </select>
          </div>

          {/* Max HR */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Max Heart Rate
            </label>
            <input
              type="number"
              name="thalach"
              value={formData.thalach}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="30–220 bpm"
              min={30}
              max={220}
              required
            />
          </div>

          {/* Exercise Angina */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Exercise Angina
            </label>
            <select
              name="exang"
              value={formData.exang}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="1">Yes</option>
              <option value="0">No</option>
            </select>
          </div>

          {/* Oldpeak */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Oldpeak (ST Depression)
            </label>
            <input
              type="number"
              step="0.1"
              name="oldpeak"
              value={formData.oldpeak}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="0.0–6.0"
              min={0}
              max={6}
              required
            />
          </div>

          {/* Slope */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Slope (ST Segment)
            </label>
            <select
              name="slope"
              value={formData.slope}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
          </div>

          {/* Major Vessels */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Major Vessels (0–3)
            </label>
            <input
              type="number"
              name="ca"
              value={formData.ca}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="0–3"
              min={0}
              max={3}
              required
            />
          </div>

          {/* Thalassemia */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">
              Thalassemia
            </label>
            <select
              name="thal"
              value={formData.thal}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select</option>
              <option value="1">Normal</option>
              <option value="2">Fixed Defect</option>
              <option value="3">Reversible Defect</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2">
            <button
              type="submit"
              className="w-full bg-red-600 text-white font-semibold py-3 rounded-xl hover:bg-red-700 transition duration-300 shadow-md"
            >
              ❤️ Predict Heart Disease
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HeartDiseasePrediction;
