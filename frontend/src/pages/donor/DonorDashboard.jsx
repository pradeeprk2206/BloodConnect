import { useState,useEffect } from "react";
import {useLocation} from "react-router-dom";
import API from "../../components/api";

function Donordashboard(){
const location=useLocation();
  const[userdata,setUserdata]=useState("")
   /*function displaydata(){
        setUserdata(location.state);
        console.log(userdata)
    }*/

   
    useEffect(()=>{
        setUserdata(location.state)
          console.log(userdata)
         
    },)

  const checkendpoint= async ()=>{
    const response= await API.get("/api/get")
    console.log(response.data);
  }
  return (
  <>
       <div>{userdata.username}</div>
       <div>qwertyui</div>
       <button onClick={()=>setCount(count+1)}>count</button>
       <button onClick={()=>{checkendpoint()}}>click me</button>
   </>
  )
}
export default Donordashboard