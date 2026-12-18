import './ConnectInsert.css'
import {useState} from 'react'
const ConnectInsert=()=>{
    const[id,setId]=useState("")
    const[name,setName]=useState("")
    const[branch,setBranch]=useState("")
    const[age,setAge]=useState("")

    const result={id,name,branch,age}

    const demo=async()=>{
        try{
        const response=await fetch("http://localhost:8080/learner/insert",{
            method:"POST",
            headers:{
                "Content-type":"Application/json"
                },
            body:JSON.stringify(result)
        })
    alert("data uploaded successfully")
    }
catch
{
    alert("unable to fetch data")
    }
}
    return(
        <div className="Form">
            <h3>Insert form</h3>
            <section className="Form1">
                <label>Id:</label>
                <input type="number" placeholder="enter name" onChange={(e)=>setId(e.target.value)}/><br/>
                <label>Name:</label>
                <input type="text" placeholder="enter name" onChange={(e)=>setName(e.target.value)}/><br/>
                <label>Branch:</label>
                <input type="text" placeholder="enter branch" onChange={(e)=>setBranch(e.target.value)}/><br/>
                <label>Age:</label>
                <input type="text" placeholder="enter age" onChange={(e)=>setAge(e.target.value)}/><br/>
                <button onClick={demo}>Submit</button>
                </section>
        </div>
        )
    }
export default ConnectInsert