import "./Header.css";
import Logo from "../images/logo.svg";
import Illustration from "../images/illustration-working.svg";
import Brand from "../images/icon-brand-recognition.svg";
import Detail from "../images/icon-detailed-records.svg";
import Fully from "../images/icon-fully-customizable.svg";
import Flogo from "../images/footerlogo.svg";
import Facebook from "../images/icon-facebook.svg";
import Instagram from "../images/icon-instagram.svg";
import Pinterest from "../images/icon-pinterest.svg";
import Twitter from "../images/icon-twitter.svg";
import Hamburger from "../images/icon-hamburger.svg";
import { Link } from "react-router-dom";
function Header(){
    function Login(){
        document.querySelector("#login").click();
    }
    return(
        <div id="header">
            <Link to="/Login" id="login" />
            <div className="header">
                <header>
                    <div>
                        <img src={Logo} alt="logo" />
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Resources</a>
                    </div>
                    <div>
                        <button onClick={Login}>Login</button>
                        <img id="hamburger" src={Hamburger} alt="" />
                    </div>
                </header>
            </div>

            <main>
                <nav>
                    <h1>More than just shorter links</h1>
                    <p>Build your brand recognition and get detailed insights on how your link are performing</p>
                    <button onClick={Login}>Get Started</button>
                </nav>
                <img src={Illustration} alt="" />
            </main>
            <section>
                <input type="text" placeholder="Shorten a link here" name="link" id="link"/>
                <button onClick={Login}>Shorten It</button>
            </section>

            <article>
                <h2>Advanced Statistics</h2>
                <p>Track how ypur links are performing across the web with our advaced statistics dashboard.</p>
            </article>

            <nav>
                <div>
                    <img src={Brand} alt="" />
                    <h4>Brand Recognition</h4>
                    <p>Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.</p>
                </div>
                <div>
                    <img src={Detail} alt="" />
                    <h4>Details Records</h4>
                    <p>Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.</p>
                </div>
                <div>
                    <img src={Fully} alt="" />
                    <h4>Fully Customizable</h4>
                    <p> Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.</p>
                </div>
            </nav>

            <div id="wrapper">
                <h4>Boost your links today </h4>
                <button onClick={Login}>Get Started</button>
            </div>
            <footer>
                <div>
                    <img src={Flogo} alt="" />
                </div>
                <div>
                    <p>Features </p>
                    <a href="#">Link Shortening</a>
                    <a href="#">Branded Links</a>
                    <a href="#">Analytics </a>
                </div>
                <div>
                    <p>Resources </p>
                    <a href="#">Blog</a>
                    <a href="#">Developer</a>
                    <a href="#">Support </a>
                </div>
                <div>
                    <p>Company</p>
                    <a href="#">About</a>
                    <a href="#">Our Team</a>
                    <a href="#">Careers</a>
                    <a href="#">Contact</a>
                </div>
                <div className="div">
                    <img src={Facebook} alt="" />
                    <img src={Instagram} alt="" />
                    <img src={Pinterest} alt="" />
                    <img src={Twitter} alt="" />
                </div>
            </footer>
        </div>
    )
}
export default Header;