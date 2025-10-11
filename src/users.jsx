import { use } from "react"

export default function Users({fatchUser}){
    
    const uset = use(fatchUser)
    console.log(uset)
    return(
        <div className="userstyle">
            <h2>Users : {uset.length}</h2>
        </div>
    )
}