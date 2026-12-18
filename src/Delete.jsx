import './Delete.css'
import {useState} from 'react'
const Delete=()=>{
    const[id,setId]=useState("")
    const result={id}
console.log(result)

    const demo=async()=>{
        const response=await delete(`http://localhost:8080/learner/delete/${id}`,{
            method:"DELETE",
            headers:{
                "Content-type":"Application/json"
                },
            body:JSON.stringify([result])
    })
}
    return(
        <div className="Form3">
            <h3>Delete form</h3>
            <section className="Form4">
            <label>Id:</label>
            <input type="number" placeholder="enter id" onChange={(e)=>setId(e.target.value)}/><br/>
            <button onClick={demo}>Delete</button>
            </section>
        </div>
        )
    }
export default Delete