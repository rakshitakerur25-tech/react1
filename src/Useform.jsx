import {useState} from 'react'
 import { ToastContainer, toast } from 'react-toastify';
const Useform=()=>
{
    const[name,setName]=useState("")
    const[name1,setName1]=useState()
const notify = () => toast("Wow so easy!");
    const nm=(e)=>{
        setName(e.target.value)
        }
    const sub=()=>{
        setName1(name)
        notify()
        }
    return(
        <div>
            <section>
                <label>Name:</label>
                <ToastContainer />
                 <h1>{name1}</h1>
                <input type="text" placeholder="Enter name" onChange={nm}/>
                <button onClick={sub}>Submit</button>

                </section>
            </div>
            )
        }
    export default Useform;