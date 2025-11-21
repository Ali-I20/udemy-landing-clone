import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import './navbar.css'
import udemy_logo from "./../../assets/Udemy_logo.svg.png"
import x_icon from "./../../assets/x-lg.svg"
import Form from 'react-bootstrap/Form';
import cart from "./../../assets/cart3.svg"
import globe from "./../../assets/globe.svg"

function Navvbar() {
  return (
    <div>
      <div height="60" className="offerSection d-flex fluid">
        <Container className="d-flex align-items-center">
          <p className="offerText mx-auto"><b>Black Friday Sale!</b> Sitewide deals from E£279.99. Ends Nov 28.</p>
          <img className='closeIcon' src={x_icon} />
        </Container>
      </div>
      <Navbar className="navi d-flex justify-content-between">
        <img className='udemyLogo' src={udemy_logo} />
        <a href="" >Explore</a>
        <Form.Control className="search" type="text" placeholder='Search'/>
        <a href="" >Plans & Pricing</a>
        <a href="" >Udemy Business</a>
        <a href="" >Teach on Udemy</a>
        <img className='cart' src={cart} />
        <div className="buttons d-flex justify-content-between">
          <button id="login">Log In</button>
          <button id="signup">Sign Up</button>
          <img className='globe' src={globe} />
        </div>
      </Navbar>
    </div>
  );
}

export default Navvbar;