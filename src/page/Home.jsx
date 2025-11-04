import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeartImg from "../assets/Heart.png";
import DiabetesImg from "../assets/Diabetes.png";
import bgimage from "../assets/bgimage.jpg";
import { AppContext } from "../context/AppContext";

const Home = () => {
  const navigate = useNavigate();
  const { patient, setPatient } = useContext(AppContext);

  const handleChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleNavigate = (path) => {
    if (!patient.name || !patient.mobile || !patient.address) {
      alert("⚠️ Please fill in all patient details before continuing!");
      return;
    }
    navigate(path);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center p-10"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      {/* 🏥 Top Heading */}
      <h1 className="text-4xl font-extrabold text-gray-900 drop-shadow-lg mb-10 text-center">
        🩺 Health Prediction Portal
      </h1>
      <button onClick={() => navigate("/DoctorLogin")} className="bg-[#C1785A] hover:bg-[#b66b4d] text-white py-2 px-6 rounded-xl transition absolute top-10 right-10">
         Doctor Login
      </button>

      {/* 🔲 Main Card */}
      <div className="bg-transparent shadow-2xl rounded-3xl p-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 backdrop-blur-sm">
        {/* 👨‍⚕️ Left Side - Patient Details */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Patient Details
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={patient.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobile"
                value={patient.mobile}
                onChange={handleChange}
                maxLength={10}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter mobile number"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Address
              </label>
              <textarea
                name="address"
                value={patient.address}
                onChange={handleChange}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter address"
                rows="5"
              ></textarea>
            </div>
          </div>
        </div>

        {/* 🧩 Right Side - Prediction Options */}
        <div className="flex flex-col justify-center text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Choose Prediction
          </h2>

          {/* 🩸 Diabetes Prediction */}
          <div
            onClick={() => handleNavigate("/DiabetesPrediction")}
            className="flex flex-col items-center py-6 mb-8 bg-[#0046FF] text-white rounded-2xl shadow-lg hover:bg-blue-600 transition transform hover:scale-105 cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-3">Diabetes Prediction</h3>
            <img src={DiabetesImg} alt="Diabetes" className="w-24 h-24" />
          </div>

          {/* ❤️ Heart Disease Prediction */}
          <div
            onClick={() => handleNavigate("/HeartDiseasePrediction")}
            className="flex flex-col items-center py-6 bg-red-500 text-white rounded-2xl shadow-lg hover:bg-red-600 transition transform hover:scale-105 cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-3">
              Heart Disease Prediction
            </h3>
            <img src={HeartImg} alt="Heart" className="w-24 h-24" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
