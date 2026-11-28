import style from "../styles/Register.module.css"
const Register = () => {
    return (
        <div id={style.Register}>
            <h1>Register</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Velit, sit dolores repudiandae exercitationem reiciendis 
                eligendi ex sint? Sed, odio maxime.</p>

            <form>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" required />

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />

                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required />

                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register