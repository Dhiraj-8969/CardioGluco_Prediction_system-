import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const DiabetesPrediction = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    pregnancies: "",
    glucose: "",
    bloodPressure: "",
    skinThickness: "",
    insulin: "",
    bmi: "",
    diabetesPedigree: "",
    age: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace with backend prediction later
    const mockPrediction = "No Risk";
    const mockProbability = 0.92;

    navigate("/result", {
      state: {
        disease: "Heart Disease",
        prediction: mockPrediction,
        probability: mockProbability,
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-200">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Diabetes Prediction
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pregnancies */}
          <div>
            <label className="block text-gray-600 mb-1">Pregnancies</label>
            <input
              type="number"
              name="pregnancies"
              value={formData.pregnancies}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Number of pregnancies"
            />
          </div>

          {/* Glucose */}
          <div>
            <label className="block text-gray-600 mb-1">Glucose Level</label>
            <input
              type="number"
              name="glucose"
              value={formData.glucose}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Glucose level (mg/dL)"
            />
          </div>

          {/* Blood Pressure */}
          <div>
            <label className="block text-gray-600 mb-1">Blood Pressure</label>
            <input
              type="number"
              name="bloodPressure"
              value={formData.bloodPressure}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Blood pressure (mmHg)"
            />
          </div>

          {/* Skin Thickness */}
          <div>
            <label className="block text-gray-600 mb-1">Skin Thickness</label>
            <input
              type="number"
              name="skinThickness"
              value={formData.skinThickness}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Skin thickness (mm)"
            />
          </div>

          {/* Insulin */}
          <div>
            <label className="block text-gray-600 mb-1">Insulin</label>
            <input
              type="number"
              name="insulin"
              value={formData.insulin}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Insulin level"
            />
          </div>

          {/* BMI */}
          <div>
            <label className="block text-gray-600 mb-1">BMI</label>
            <input
              type="number"
              name="bmi"
              value={formData.bmi}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Body Mass Index"
            />
          </div>

          {/* Diabetes Pedigree Function */}
          <div>
            <label className="block text-gray-600 mb-1">
              Diabetes Pedigree Function
            </label>
            <input
              type="number"
              step="0.01"
              name="diabetesPedigree"
              value={formData.diabetesPedigree}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Genetic risk factor"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-gray-600 mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter age"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-3 rounded-xl hover:bg-blue-600 transition duration-300 shadow-md">
            Predict Diabetes
          </button>
        </form>
      </div>
    </div>
  )
}

export default DiabetesPrediction