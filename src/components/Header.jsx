import { Link } from "react-router-dom"
import style from "./Header.module.css"
const Header = () => {
    return (
        <header id={style.header}>
            <div className={style.navBrand}>
                <div className={style.logo}>
                    <i className="ri-flight-takeoff-line"></i>
                </div>
                <h3>JapaLogistic</h3>
            </div>
            <div className={style.navLinks}>
                <ul>
                    <Link><li>Home</li></Link>
                    <Link><li>About</li></Link>
                    <Link><li>Service</li></Link>
                    <Link><li>Tours</li></Link>
                    <Link><li>Contact</li></Link>
                </ul>
            </div>
            <div className={style.auth}>
                <Link>Sign up</Link>
                <Link>Make Bookings</Link>
            </div>
            <div className={style.menu}>
                <i class="ri-menu-fill"></i>
            </div>
        </header>
    )
}
export default Header