import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import withRouter from '../utils/withRouter';
import '../styles/LoginComponent.css';

class Login extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      txtUsername: 'sonkk',
      txtPassword: '123',
      currentImageIndex: 0
    };
    this.carouselImages = [
      require('../picture/nguoi1.jpg'),
      require('../picture/nguoi2.jpg'),
      require('../picture/nguoi3.jpg'),
      require('../picture/nguoi4.jpg'),
      require('../picture/nguoi5.jpg'),
      require('../picture/nguoi6.jpg')
    ];
  }

  componentDidMount() {
    this.carouselInterval = setInterval(() => {
      this.setState((prevState) => ({
        currentImageIndex: (prevState.currentImageIndex + 1) % this.carouselImages.length
      }));
    }, 4000); // Change image every 4 seconds
  }

  componentWillUnmount() {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }

  btnLoginClick = (e) => {
    e.preventDefault();
    const { txtUsername, txtPassword } = this.state;

    if (txtUsername && txtPassword) {
      const account = { username: txtUsername, password: txtPassword };
      this.apiLogin(account);
    } else {
      alert('Please input username and password');
    }
  };

  apiLogin(account) {
    axios.post('http://localhost:3000/api/customer/login', account)
      .then((res) => {
        const result = res.data;
        if (result.success === true) {
          this.context.setToken(result.token);
          this.context.setCustomer(result.customer);
          this.props.navigate('/home');
        } else {
          alert(result.message);
        }
      })
      .catch((err) => {
        console.error(err);
        alert('SERVER ERROR !');
      });
  }

  prevImage = () => {
    this.setState((prevState) => ({
      currentImageIndex: (prevState.currentImageIndex - 1 + this.carouselImages.length) % this.carouselImages.length
    }));
  };

  nextImage = () => {
    this.setState((prevState) => ({
      currentImageIndex: (prevState.currentImageIndex + 1) % this.carouselImages.length
    }));
  };

  render() {
    return (
      <div className="login-container">
        <div className="carousel-section">
          <div className="carousel-controls">
            <button 
              className="carousel-arrow carousel-prev"
              onClick={() => this.prevImage()}
              title="Previous"
            >
              ❮
            </button>
            
            <div className="carousel-wrapper">
              <img 
                src={this.carouselImages[this.state.currentImageIndex]} 
                alt="Carousel" 
                className="carousel-image" 
              />
            </div>
            
            <button 
              className="carousel-arrow carousel-next"
              onClick={() => this.nextImage()}
              title="Next"
            >
              ❯
            </button>
          </div>
          
          <div className="carousel-dots">
            {this.carouselImages.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${index === this.state.currentImageIndex ? 'active' : ''}`}
                onClick={() => this.setState({ currentImageIndex: index })}
              ></span>
            ))}
          </div>
        </div>
        
        <div className="login-form-section">
          <div className="login-card">
            <h2 className="login-title">CUSTOMER LOGIN</h2>
            
            <form className="login-form" onSubmit={this.btnLoginClick}>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Type your username"
                  value={this.state.txtUsername}
                  onChange={(e) => this.setState({ txtUsername: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Type your password"
                  value={this.state.txtPassword}
                  onChange={(e) => this.setState({ txtPassword: e.target.value })}
                />
              </div>

              <div className="forgot-password">
                <a href="#forgot">Forgot password?</a>
              </div>

              <button 
                type="submit" 
                className="login-btn"
              >
                LOGIN
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Login);