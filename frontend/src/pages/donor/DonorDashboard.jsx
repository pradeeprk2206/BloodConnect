import { useState,useEffect } from "react";
import {useLocation} from "react-router-dom";
import API from "../../components/api";

function Donordashboard(){
  const[userdata,setUserdata]=useState([])
   /*function displaydata(){
        setUserdata(location.state);
        console.log(userdata)
    }*/
  useEffect(()=>{
    const getdata=async()=>
        {
          try {
          const token = localStorage.getItem("token")
          const response = await API.get("/api/donors/getdonors",{
            headers:{
              Authorization: `Bearer ${token}`  
            }
          });
          if (response.data.success === true) {
            setUserdata(response.data.data);
          } else {
            console.log(response.data.message);
          }
        } catch (error) {
          console.error(error.response.data);
        }
        }
        getdata()
      }, []);
    

    return(
    <>
        <h1>Welcome to Donor Dashboard</h1>
               <table>
            <thead>
              <tr>
                <th>S.no</th>
                <th>user_id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              {userdata.map((user,index)=>(
                <tr key={user._id}>
                  <td>{index+1}</td>
                  <td>{user._id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                </tr>
              ))}
            </tbody>
        </table>
   </>
  )
}
export default Donordashboard