
import {useState,useEffect} from 'react'
const Hook1=()=>
{
    const[data,setData]=useState('sai');
    useEffect(()=>{
         if(data=='sai')
            {
                setData('nivas')
                }
            else
            {
                setData('prajwal')
                }
        },[]);
    return(
        <div>{data}
            </div>

        )
    }

export default Hook1