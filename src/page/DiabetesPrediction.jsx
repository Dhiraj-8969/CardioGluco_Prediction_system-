import React, { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/bgimage.jpg"; // 🖼️ add your background image here
import { AppContext } from "../context/AppContext";

const DiabetesPrediction = () => {
  const navigate = useNavigate();
  const { patient, setResult, url} = useContext(AppContext);
  const [sex, setSex] = useState("");
  const [formData, setFormData] = useState({
    Pregnancies: "",
    Glucose: "",
    BloodPressure: "",
    SkinThickness: "",
    Insulin: "",
    BMI: "",
    DiabetesPedigreeFunction: "",
    Age: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // If male, force Pregnancies = 0
    const finalData = {
      ...formData,
      Pregnancies: sex === "0" ? 0 : formData.Pregnancies,
    };

    try {
      const response = await axios.post(
        `${url}/predict/diabetes`,
        finalData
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
        {/* 🧍 Patient Details Section */}
        {patient && (
          <div className="mb-8 p-5 border border-blue-300 rounded-xl bg-blue-50">
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Patient Details
            </h2>
            <p><span className="font-semibold">Name:</span> {patient.name}</p>
            <p><span className="font-semibold">Mobile:</span> {patient.mobile}</p>
            <p><span className="font-semibold">Address:</span> {patient.address}</p>
          </div>
        )}

        {/* 🧪 Diabetes Prediction Form */}
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Diabetes Prediction Form
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gender */}
          <div>
            <label className="block text-gray-600 mb-1 font-semibold">Gender</label>
            <select
              name="sex"
              value={sex}
              onChange={(e) => setSex(e.target.value)}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            >
              <option value="">Select</option>
              <option value="0">Male</option>
              <option value="1">Female</option>
            </select>
          </div>

          {/* Pregnancies */}
          {sex === "1" && (
            <div>
              <label className="block text-gray-600 mb-1 font-semibold">Pregnancies</label>
              <input
                type="number"
                name="Pregnancies"
                value={formData.Pregnancies}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="0-15"
                min={0}
                max={15}
              />
            </div>
          )}

          {/* Other fields */}
          {[
            { label: "Glucose Level", name: "Glucose", placeholder: "20-600 mg/dL" },
            { label: "Blood Pressure", name: "BloodPressure", placeholder: "40-250 mmHg" },
            { label: "Skin Thickness", name: "SkinThickness", placeholder: "5-80 mm" },
            { label: "Insulin", name: "Insulin", placeholder: "0-300 µU/mL" },
            { label: "BMI", name: "BMI", placeholder: "10-70" },
            { label: "Diabetes Pedigree Function", name: "DiabetesPedigreeFunction", placeholder: "0.0-2.5" },
            { label: "Age", name: "Age", placeholder: "0-120 years" },
          ].map((item, idx) => (
            <div key={idx}>
              <label className="block text-gray-600 mb-1 font-semibold">{item.label}</label>
              <input
                type="number"
                name={item.name}
                value={formData[item.name]}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder={item.placeholder}
                required
              />
            </div>
          ))}

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-md"
            >
              🔍 Predict Diabetes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiabetesPrediction;
