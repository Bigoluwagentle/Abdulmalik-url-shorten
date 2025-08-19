import "./Login.css";
import Logo from "../images/footerlogo.svg";
import { Link } from "react-router-dom";

function Login(){
    return(
        <div id="login">
            <Link to="/Dashboard" id="dash"/>
            <section className="section"></section>
            <section>
                <form>
                    <h2>Login to <img src={Logo} alt="" /></h2>
                    <div>
                        <nav>
                            <label>Username</label>
                            <input type="text" id="username" placeholder="Enter your Username" />
                        </nav>
                        <nav>
                            <label>Password</label>
                            <input type="password" placeholder="Enter your Password" />
                        </nav>
                        <nav>
                            <button onClick={() => {
                                // e.preventDefault();
                                document.querySelector("#dash").click();
                                const usernameInput = document.getElementById("username").value;
                                window.sessionStorage.setItem("username", usernameInput);
                            }}>Login</button>
                        </nav>
                    </div>
                </form>
            </section>
        </div>
    )
}
export default Login;