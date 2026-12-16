import {useState} from 'react'
const Hook2=()=>
{
    const[data,setData]=useState(false)
    return(
        <div>
            {data?'Rakshi':'Sai'}
            </div>
        )
    }
export default Hook2