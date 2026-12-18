const PromiseKey=()=>{
    let data=new Promise((resolve,reject)=>{
        if(true)
        {
            resolve("data fetched successfully")
            }
        else
        {
            reject("failed to fetch data")
            }
        })
    data.then(one=>console.log(one))
        .catch(error=>console.log(error))
    return(
        <div>

        </div>
        )
    }
export default PromiseKey