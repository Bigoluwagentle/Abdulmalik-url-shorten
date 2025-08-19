import "./Dashboard.css";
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
const user = window.sessionStorage.getItem("username");
const input = document.querySelector("input");
const apiKey = "31389a0ff40221a5195d5ab10e071ddf4ae7a490";
function Dashboard(){
    async function short() {
        const longurl = input.value;
        const response = await fetch("https://api-ssl.bitly.com/v4/shorten",{
            method: "POST", 
            headers: {
                "Authorization" : `Bearer ${apiKey}`,
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({long_url:longurl})
        });
        const data = await response.json();
        console.log(data);

        if(input.value === ""){
            input.style.border ="1px solid red";
        }else {
            const longurl = input.value;
            const response = await fetch("https://api-ssl.bitly.com/v4/shorten",{
                method: "POST", 
                headers: {
                    "Authorization" : `Bearer ${apiKey}`,
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify({long_url:longurl})
            });
            const data = await response.json();
            input.style.border ="1px solid transparent";
            const div = document.createElement("div");
            const h4 = document.createElement("h4");
            h4.innerHTML = input.value;
            const nav = document.createElement("nav");
            const p = document.createElement("p");
            p.innerHTML = data.link || "error";

            const button = document.createElement("button");
            button.innerHTML = "Copy";
            button.onclick = function() {
                button.innerHTML = "Copied!";
                button.style.backgroundColor = "hsl(260, 8%, 14%)";
                const a = document.createElement("a");
                a.href = p.innerHTML;
                a.target = "_blank";
                a.click();
                document.querySelector("summary").appendChild(a);
                document.querySelector("summary").removeChild(a);
            }
            
            div.append(h4, nav);
            nav.append(p, button);
            document.querySelector("summary").appendChild(div);
            input.value = "";
        }

    }
    function ham(){
        document.querySelector("#mobile").style.display = "flex";
    }
    function close(){
        document.querySelector("#mobile").style.display = "none";
    }
    return(
        <div id="dashboard">
            <div className="header">
                <header>
                    <div>
                        <img id="hamburger" src={Hamburger} onClick={ham} alt="" />
                        <img src={Logo} alt="" />
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Resources</a>
                    </div>
                    <div>
                        <button>Welcome, {user}</button>
                    </div>
                </header>
            </div>
            <div id="mobile">
                <div className="mobile">
                    <p onClick={close}>X</p>
                    <div>
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Resources</a>
                    </div>
                    
                </div>
            </div>
            <main>
                <nav>
                    <h1>More than just shorter links</h1>
                    <p>Build your brand recognition and get detailed insights on how your link are performing</p>
                    <button>Get Started</button>
                </nav>
                <img src={Illustration} alt="" />
            </main>
            <section>
                <input type="text" placeholder="Shorten a link here" name="link" id="link" />
                <button onClick={short}>Shorten It</button>
            </section>
            <summary>

            </summary>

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
                <button>Get Started</button>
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
export default Dashboard;