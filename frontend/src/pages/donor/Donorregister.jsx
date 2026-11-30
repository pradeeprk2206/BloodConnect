import { registerschema } from "../../components/formSchema/registerschema";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import image from "../../assets/images.png";
import API from "../../components/api";

function Donorregister() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerschema),
  });

  const onSubmit2 = async (data) => {
    try {
      const response = await API.post("/api/users/registerdonor", {
        name: data.username,
        email: data.email,
        password: data.password,
        age: data.age,
      });
      if (response.data.success === true) {
        alert("Register Success");
        navigate("/donor/login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <h1 className="heading">Donor Register Form</h1>
      <img src={image} className="image" />
      <form className="form" onSubmit={handleSubmit(onSubmit2)}>
        USERNAME : <input type="text" className="name" placeholder="Enter your UserName here" {...register("username")} /><br />
        <p>{errors.username?.message}</p>
        EMAIL : <input type="email" className="email" placeholder="Enter your Email here" {...register("email")} /><br />
        <p>{errors.email?.message}</p>
        PASSWORD : <input type="password" className="password" placeholder="Enter your Password here" {...register("password")} /><br />
        <p>{errors.password?.message}</p>
        AGE : <input type="number" className="age" placeholder="Enter your Age here" {...register("age")} /><br />
        <p>{errors.age?.message}</p>
        <button type="submit" className="bg-red-500">Submit</button>
      </form>
    </>
  );
}

export default Donorregister;