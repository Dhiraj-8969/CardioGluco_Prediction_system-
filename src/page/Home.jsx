import { NavLink } from "react-router-dom";
import HeartImg from "../assets/Heart.png";
import DiabetesImg from "../assets/Diabetes.png";


const Home = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-150 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8">Health Prediction</h1>

        <NavLink to="/DiabetesPrediction">
          <div className="flex flex-col items-center py-4 mb-6 bg-blue-500 text-white rounded-2xl shadow-lg hover:bg-blue-600 transition transform hover:scale-105 cursor-pointer">
            <h2 className="text-xl font-semibold mb-3">Diabetes Prediction</h2>
            <img src={DiabetesImg} alt="Diabetes" className="w-24 h-24" />
          </div>
        </NavLink>

        <NavLink to="/HeartDiseasePrediction">
          <div className="flex flex-col items-center py-4 bg-red-500 text-white rounded-2xl shadow-lg hover:bg-red-600 transition transform hover:scale-105 cursor-pointer">
            <h2 className="text-xl font-semibold mb-3">Heart Disease Prediction</h2>
            <img src={HeartImg} alt="Heart" className="w-24 h-24" />
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
