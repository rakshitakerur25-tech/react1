import{useState,useEffect} from 'react'
let data="http://localhost:8080/learner/fetch"

const Connect=()=>{
    const[details,setDetails]=useState([])
    const demo=async()=>{
        let response=await fetch(data)
        let result=await response.json()
        setDetails(result)
        }
    useEffect(()=>{
        demo()
        },[])
    return(
        <div>
            {details.map((mgk)=>{
                return(
                    <div>
                        <h3>{mgk.id}</h3>
                        <h3>{mgk.name}</h3>
                         <h3>{mgk.branch}</h3>
                          <h3>{mgk.age}</h3>
                    </div>
                    )
                })}
        </div>
        )
    }
export default Connect