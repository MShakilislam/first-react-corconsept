import { use } from "react"
import Friend from "./friend"

export default function Friends({friendsPromiss}){

    const friends = use(friendsPromiss)
    console.log(friends)

    return(
        <div className="userstyle">
            <h3>Friends :{friends.length}</h3>
            {
                friends.map(friend => <Friend key={friend.id} friend={friend}></Friend>)
            }
        </div>
    )
}