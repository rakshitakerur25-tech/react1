import {array} from './Arrayobject1.js'
const Arrayobject1=()=>{
    return(
        <div>
            {array.map((a)=>{
                return(
                    <div>
                        <h3>ID:{a.id}</h3>
                        <h3>Name:{a.name}</h3>
                        <h3>Branch:{a.branch}</h3>
                    </div>
                    )
                })}
        </div>
        )
    }
export default Arrayobject1