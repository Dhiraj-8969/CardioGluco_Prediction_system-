import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const HeartDiseasePrediction = () => {
  const navigate = useNavigate()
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:5000/predict/heart", formData);
      const result = response.data;
      navigate("/result", { state: result });
    } catch (error) {
      console.error("Error during prediction:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-red-100 to-red-200">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          Heart Disease Prediction
        </h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Age */}
          <div>
            <label className="block text-gray-600 mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter age (0-120 years)"
              min={0}
              max={120}
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-600 mb-1">Gender</label>
            <select
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="1">Male</option>
              <option value="0">Female</option>
            </select>
          </div>

          {/* Chest Pain Type */}
          <div>
            <label className="block text-gray-600 mb-1">Chest Pain Type</label>
            <select
              name="cp"
              value={formData.cp}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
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
            <label className="block text-gray-600 mb-1">Resting Blood Pressure</label>
            <input
              type="number"
              name="trestbps"
              value={formData.trestbps}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="60-250 mmHg"
              min={60}
              max={250}
            />
          </div>

          {/* Cholesterol */}
          <div>
            <label className="block text-gray-600 mb-1">Cholesterol</label>
            <input
              type="number"
              name="chol"
              value={formData.chol}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="100-600 mg/dL"
              min={100}
              max={600}
            />
          </div>

          {/* Fasting Blood Sugar */}
          <div>
            <label className="block text-gray-600 mb-1">Fasting Blood Sugar</label>
            <select
              name="fbs"
              value={formData.fbs}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="1"> 120 mg/dL (True)</option>
              <option value="0">≤ 120 mg/dL (False)</option>
            </select>
          </div>

          {/* Resting ECG */}
          <div>
            <label className="block text-gray-600 mb-1">Resting ECG</label>
            <select
              name="restecg"
              value={formData.restecg}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="0">Normal</option>
              <option value="1">ST-T wave abnormality</option>
              <option value="2">Left ventricular hypertrophy</option>
            </select>
          </div>

          {/* Max HR */}
          <div>
            <label className="block text-gray-600 mb-1">Max Heart Rate</label>
            <input
              type="number"
              name="thalach"
              value={formData.thalach}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="30-220 bpm"
              min={30}
              max={220}
            />
          </div>

          {/* Exercise Angina */}
          <div>
            <label className="block text-gray-600 mb-1">Exercise Angina</label>
            <select
              name="exang"
              value={formData.exang}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="1">Yes</option>
              <option value="0">No</option>
            </select>
          </div>

          {/* Oldpeak */}
          <div>
            <label className="block text-gray-600 mb-1">Oldpeak (ST Depression)</label>
            <input
              type="number"
              step="0.1"
              name="oldpeak"
              value={formData.oldpeak}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter value (0.0-6.0)"
              min={0}
              max={6}
            />
          </div>

          {/* Slope */}
          <div>
            <label className="block text-gray-600 mb-1">Slope (ST Segment)</label>
            <select
              name="slope"
              value={formData.slope}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
          </div>

          {/* Major Vessels */}
          <div>
            <label className="block text-gray-600 mb-1">Major Vessels (0–3)</label>
            <input
              type="number"
              name="ca"
              value={formData.ca}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="0–3"
              min={0}
              max={3}
            />
          </div>

          {/* Thal */}
          <div>
            <label className="block text-gray-600 mb-1">Thalassemia</label>
            <select
              name="thal"
              value={formData.thal}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="1">Normal</option>
              <option value="2">Fixed Defect</option>
              <option value="3">Reversible Defect</option>
            </select>
          </div>
        </form>

        {/* Submit Button */}
        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full mt-6 bg-red-500 text-white font-semibold py-3 rounded-xl hover:bg-red-600 transition duration-300 shadow-md"
        >
          Predict Heart Disease
        </button>
      </div>
    </div>
  );
};

export default HeartDiseasePrediction;
