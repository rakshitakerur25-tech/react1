const ArrayObject=()=>{
    let data=[{
        name:"Rakshi",
        age:22,
        branch:"cse",
        address:"Mysore"
        }
    ]
    return(
       <div>
{/*            <h2>{data[0].name}</h2> */}
{/*            <h2>{data[0].age}</h2> */}
         {data.map((d)=>{
             return(
                 <div>
                     <h2>{d.name}</h2>
                      <h2>{d.age}</h2>
                       <h2>{d.branch}</h2>
                        <h2>{d.address}</h2>
                 </div>

             )})}
       </div>
       )
   }
export default ArrayObject