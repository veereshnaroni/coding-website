import { useEffect,useState } from "react";
import axios from "axios";

export default function Problems(){

  const [problems,setProblems] = useState([]);

  useEffect(()=>{

    axios.get("http://localhost:5000/api/problems")
    .then(res=>setProblems(res.data))

  },[]);

  return(

    <div style={{padding:"20px"}}>

      <h2>Coding Problems</h2>

      {problems.map(p=>(
        <div key={p._id} style={{border:"1px solid gray",margin:"10px",padding:"10px"}}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <b>{p.difficulty}</b>
        </div>
      ))}

    </div>

  )
}