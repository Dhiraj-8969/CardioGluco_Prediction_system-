import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DoctorImg from "../assets/doctor.png"; 
import { AppContext } from "../context/AppContext";

const DoctorLogin = () => {
  const [doctor, setDoctor] = useState({ doctorId: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { url, setToken } = useContext(AppContext);

  // Handle Input Change
  const handleChange = (e) => {
    setDoctor({ ...doctor, [e.target.name]: e.target.value });
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${url}/doctor-login`, doctor);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        navigate("/DoctorDashboard");
      } else {
        setError("Invalid doctor ID or password");
      }
    } catch (err) {
      setError("Server error, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* 🩺 Left Side - Image */}
        <div className="flex items-center justify-center">
          <img src={DoctorImg} alt="Doctor" className="w-90 h-auto" />
        </div>

        {/* 🔐 Right Side - Login Form */}
        <div className="flex flex-col justify-center text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
            👨‍⚕️ Doctor Login
          </h1>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email Address
              </label>
              <input
                type="text"
                name="doctorId"
                value={doctor.doctorId}
                onChange={handleChange}
                required
                placeholder="doctorId"
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={doctor.password}
                onChange={handleChange}
                required
                placeholder="Enter password"
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-md"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-6 text-center md:text-left">
            For access to patient reports and predictions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;
