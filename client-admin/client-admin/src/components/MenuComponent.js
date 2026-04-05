import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import MyContext from '../contexts/MyContext';
import '../styles/MenuComponent.css';

class Menu extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      isMenuOpen: true
    };
  }

  toggleMenu = () => {
    this.setState(prevState => ({
      isMenuOpen: !prevState.isMenuOpen
    }));
  }

  render() {
    const { isMenuOpen } = this.state;

    return (
      <>
        <div className="header-top">
          <div className="header-left">
            <button className="hamburger-btn" onClick={this.toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          <div className="header-search">
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Tìm kiếm" 
                className="search-input"
              />
              <button className="search-btn">
                <span className="search-icon">🔍</span>
              </button>
              <button className="voice-btn">
                <span className="voice-icon">🎤</span>
              </button>
            </div>
          </div>

          <div className="header-user">
            Hello <b>{this.context.username}</b> |{' '}
            <a href="" onClick={this.lnkLogoutClick}>
              Logout
            </a>
          </div>
        </div>

        <div className={`sidebar ${isMenuOpen ? 'open' : 'closed'}`}>
          <ul className="menu">
            <li className="menu">
              <Link to="/admin/home">Home</Link>
            </li>

            <li className="menu">
              <Link to="/admin/category">Category</Link>
            </li>

            <li className="menu">
              <Link to="/admin/product">Product</Link>
            </li>

            <li className="menu">
              <Link to="/admin/order">Order</Link>
            </li>

            <li className="menu">
              <Link to="/admin/customer">Customer</Link>
            </li>
          </ul>
        </div>
      </>
    );
  }

  lnkLogoutClick = (e) => {
    e.preventDefault();
    this.context.setToken('');
    this.context.setUsername('');
  };
}

export default Menu;