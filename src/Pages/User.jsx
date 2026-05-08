import { Link } from "react-router-dom"
const User = () => {
    const user = [
        {id:1,name:"User 1", email: "user1@gmail.com"},
        {id:2,name:"User 2", email: "user2@gmail.com"},
        {id:3,name:"User 3", email: "user3@gmail.com"},
        {id:4,name:"User 4", email: "user4@gmail.com"},
    ]
  return (
    <>
    {user.map((data)=>
    <div key={data.id}>
        <Link to={`/user/${data.id}`}><h1>{data.name}</h1></Link>
    </div>)}
    </>
  )
}

export default User