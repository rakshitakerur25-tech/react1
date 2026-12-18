// let one=[9,1,1,0]
// let two=[4,3,8]
// let three=[3,6,6]
//
// let four=[...one,...two,...three]


let one={"name":"Asha","age":25}
let two={"branch":"cse"}
let three={"color":"yellow"}

let four={...one,...two,...three}
const SpreadOperator=()=>{
    return(
        <div>
{/*             <h2>{four}</h2> */}
<h1>{four.color}</h1>
        </div>
        )
    }
export default SpreadOperator