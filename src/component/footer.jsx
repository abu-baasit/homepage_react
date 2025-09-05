import ProfilePicture2 from "../assets/e-learn-4.jpeg";

const Footer = () => {
  return (
    <div>
      <footer>
        <div className="contact-me">
        <h1 style={{fontSize:"3rem" ,fontFamily:"Playfair Display", lineHeight:"3rem"}}>Contact Me </h1>
        <p>
          Please get in touch if you think our work could <br/> be mutually beneficial!
        </p>
        <p>
          1234 Random Road <br/>
          Random Town, Califonia  1234
        </p>
        <p><i className="fa-solid fa-phone" style={{color: "aliceblue"}}></i> 555-555-5555</p>
        <p><i className="fa-solid fa-envelope" style={{color: "aliceblue"}}></i>  saheedegunsola@gmail.com</p>
          
        <span>
                <i className="fa-brands fa-github" style={{color: "#000", fontSize: "30px"}}></i>
                <i className="fa-brands fa-linkedin" style={{color: "#000", fontSize: "30px"}}></i>
                <i className="fa-brands fa-twitter" style={{color: "#000", fontSize: "30px"}}></i>                 
            
        </span>
        </div>
        <div>
          <img src={ProfilePicture2} alt="profile picture for footer"/>
        </div>
      
      </footer>
        
    </div>
  )
}

export default Footer