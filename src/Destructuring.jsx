const Destructuring=(props)=>
{
    const{name,age,branch,address}=props.name1
    return(
        <div>
            <h1>{name} </h1>
             <h1>{age} </h1>
              <h1>{branch} </h1>
               <h1>{address} </h1>
            </div>
        )
    }
export default Destructuring