import { Link } from "react-router-dom"
import './header.less'
export default function Header(){
    return(
        <>
            <header>
                <div className="container">
                    <h1>LOGO</h1>
                    <menu>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/services">Services</Link>
                        <Link to="contact">Contact us</Link>
                    </menu>
                </div>
            </header>
        </>
    )
}