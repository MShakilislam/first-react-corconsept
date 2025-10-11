import { use } from "react"
import Post from './post'

export default function Postes({fetchPromis}){
    
    const posts = use(fetchPromis)
    console.log(posts)


    return(
        <div className="userstyle">
            <h3>All Posts are hear : {posts.length} </h3>
            {
                posts.map(post => <Post post={post}></Post>)
            }
        </div>
    )
}