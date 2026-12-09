import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import image from "../../assets/images.png";
import API from "../../components/api";
import { jwtDecode } from "jwt-decode";


function Login() {
  const navigate = useNavigate();
  const [logindata, setLogindata] = useState({ email: "", password: "" });

  function handlechange(e)  {
    setLogindata({ ...logindata, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
      const response = await API.post("/api/auth/logindonor", logindata);
      console.log(response.data)
        if(response.data.success === true){
          
          localStorage.setItem("token", response.data.token)
        const decode=jwtDecode(response.data.token)
        if(decode.role==="user"){
             alert("login success");
        navigate("/donor/donordashboard", {state: response.data.user})}
        
        else{
          alert("Login for donor successfull")
//navigate("/dashboard",{state:response.data.user})
        }
      }
    }
    catch(error)
    {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <>
      <h1 className="heading">Donor Login Form</h1>
      <img src={image} className="image" />
      <form className="form" onSubmit={handleSubmit}>
        EMAIL : <input type="email" className="email" required placeholder="Enter your Email here" name="email" onChange={handlechange} /><br />
        PASSWORD : <input type="password" className="password" required placeholder="Enter your Password here" name="password" onChange={handlechange} /><br />
        <button type="submit" className="bg-red-500">Submit</button>
      </form>
      <div className="text-center mt-4">
        <p>Don't have an Account</p>
        <Link to="/donor/Donorregister" className="text-blue-500 hover:underline">Register Here</Link>
      </div>
    </>
  );
}

export default Login;