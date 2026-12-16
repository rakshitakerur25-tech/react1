import {useState} from 'react'
const Counterapp=()=>
{
    const[number,setNumber]=useState(0)
    const increment=()=>{
        setNumber(number+1)
        }
    const decrement=()=>{
        if(number>0){
            setNumber(number-1)
            }
        }
    const reset=()=>{
        setNumber(0)
        }
    return(
        <div>
            <h1>Counter App</h1>
            <h2>{number}</h2>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>reset</button>
            </div>
        )
    }
export default Counterapp;