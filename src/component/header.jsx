import ProfilePicture from "../assets/avatar-jessica.jpeg";
const Header = () => {
  return (
    <div>
        <header>
                
        <svg className="bg-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {/* polygon(0 0, 100% 0, 100% 70%, 0% 100%)   */}
                <polygon points="0,0 100,0 100,60 0,100"></polygon>
              </svg>
            <div className="profileimage">
                {/* <img src={ProfilePicture} alt="my profile picture"/> */}
                 <span>Ashley Williams</span>  
            </div>
            <div className="about-me">
              <h1> About Me</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dicta ratione et, ea natus excepturi 
                pariatur delectus eligendi a aspernatur repellat quas totam maxime inventore necessitatibus harum,
                 voluptatem accusamus consectetur.LoremLorem ipsum dolor sit amet consectetur adipisicing elit. Odit dicta ratione et, ea natus excepturi 
                pariatur delectus eligendi a aspernatur repellat quas totam maxime inventore necessitatibus harum,
                 
              </p>
              <span>
                <i className="fa-brands fa-github" style={{color: "#000", fontSize: "30px"}}></i>
                <i className="fa-brands fa-linkedin" style={{color: "#000", fontSize: "30px"}}></i>
                <i className="fa-brands fa-twitter" style={{color: "#000", fontSize: "30px"}}></i>                 
            
              </span>
            </div>
            
        </header>
    </div>
  )
}

export default Header