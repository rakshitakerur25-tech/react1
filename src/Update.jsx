import './Update.css'
import {useState} from 'react'
const Update=()=>{
        const[id,setId]=useState("")
        const[name,setName]=useState("")
        const[branch,setBranch]=useState("")
        const[age,setAge]=useState("")

        const result={id,name,branch,age}

        const demo=async()=>{
            const response=await fetch(`http://localhost:8080/learner/update/${id}`,{
                method:"PUT",
                headers:{
                    "Content-type":"Application/json"
                    },
                body:JSON.stringify(result)
                })
            }
         return(
        <div className="Form5">
             <h3>Update form</h3>
             <section className="Form6">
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
export default Update