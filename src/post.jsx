
export default function Post({post}) {
    return(
        <div className="userstyle">
            <h1>{post.id}</h1>
            <h2>{post.title}</h2>
            <h5>{post.body}</h5>
        </div>
    )
}