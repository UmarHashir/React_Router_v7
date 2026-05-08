import { useLocation, useParams , useNavigate } from "react-router-dom"


const Dynamic_Routing = () => {
  const { slug } = useParams();
  const user = [
    { id: 1, name: "User 1", email: "user1@gmail.com" },
    { id: 2, name: "User 2", email: "user2@gmail.com" },
    { id: 3, name: "User 3", email: "user3@gmail.com" },
    { id: 4, name: "User 4", email: "user4@gmail.com" },
  ]
  const specific_user = user.find(data => data.id == slug)

  const location = useLocation();
  const Navigate = useNavigate();
  return (
    <div>
      <h1>ID: {specific_user.id}</h1>
      <h1>Name: {specific_user.name}</h1>
      <h1>Gmail: {specific_user.email}</h1>

      {location.pathname == '/user/3' &&
        <div>
          <h1>Hello {specific_user.name}</h1>
        </div>
      }

      <div>
        <button onClick={()=>Navigate('/')}>Go to home</button>
      </div>
    </div>
  )
}

export default Dynamic_Routing