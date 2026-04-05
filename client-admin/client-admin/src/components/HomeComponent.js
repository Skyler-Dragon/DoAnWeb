import React, { Component } from 'react';
import '../styles/HomeComponent.css';

class Home extends Component {
  render() {
    return (
      <div className="align-center">
        <h2 className="text-center">ADMIN HOME</h2>
        <img
          src="logo.svg"
          alt="Admin Logo"
        />
      </div>
    );
  }
}

export default Home;
