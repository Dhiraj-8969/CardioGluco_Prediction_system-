import { createContext, useState} from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false);
  const [patient, setPatient] = useState({
    name: "",
    mobile: "",
    address: "",
  })
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const [DiabetesFormData, setDiabetesFormData] = useState({
      Pregnancies: "",
      Glucose: "",
      BloodPressure: "",
      SkinThickness: "",
      Insulin: "",
      BMI: "",
      DiabetesPedigreeFunction: "",
      Age: "",
    });
    const [HeartFormData, setHeartFormData] = useState({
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

  const url = 'http://127.0.0.1:5000';

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/DoctorLogin");
  };

  return (
    <AppContext.Provider value={{ url, token, setToken, logout, patient, setPatient, result, setResult, DiabetesFormData, setDiabetesFormData, HeartFormData, setHeartFormData}}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;