import { Link } from "react-router-dom"

const Layout = () => {
  return (
    <>
    <div>
        <header>
            <nav>
                <Link to='/'>Home</Link> | <Link to='/product'>Products</Link> | {" "}
                <Link to='/about'>About</Link>
            </nav>
        </header>
        <footer>
            <p>copyright 2026 My Shop</p>
        </footer>
    </div>
    </>
  )
}

export default Layout