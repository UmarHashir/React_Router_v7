import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
const Nav = () => {
    const [isLoggedIn, setisLoggedIn] = useState(false)

    const navigate = useNavigate();

    const handleLogin = () => {
        setisLoggedIn(true);
        navigate('/user');
    }
    const handleLogout = () => {
        setisLoggedIn(false);
        navigate('/')
    }
    return (
        <div>
            <ul>
                <li>
                    <Link to={'/'}>Home</Link>
                </li>

                {isLoggedIn && <>
                    <li>
                        <Link to={'/user'}>User</Link>
                    </li>
                    <li>
                        <button onClick={handleLogout}>Log out</button>
                    </li>
                </>
                }

                {!isLoggedIn && <>
                    <li>
                        <Link to={'/about'}>About</Link>
                    </li>
                    <li>
                        <Link to={'/contact'}>Contact</Link>
                    </li>
                    <li>
                        <button onClick={handleLogin}>Log in</button>
                    </li>
                </>
                }
            </ul>
        </div>
    )
}

export default Nav