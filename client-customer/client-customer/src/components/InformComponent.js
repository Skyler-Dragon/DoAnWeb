import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import MyContext from '../contexts/MyContext';

class Inform extends Component {
  static contextType = MyContext;

  // ===== EVENT HANDLERS =====
  lnkLogoutClick() {
    this.context.setToken('');
    this.context.setCustomer(null);
    this.context.setMycart([]); // Xóa giỏ hàng khi người dùng đăng xuất
  }

  render() {
    const { token, customer, mycart } = this.context;

    return (
      <div className="border-bottom">
        <div className="float-left">
          {token === '' ? (
            <div>
              <Link to="/login">Login</Link> | <Link to="/signup">Sign-up</Link> | <Link to="/active">Active</Link>
            </div>
          ) : (
            <div>
              Hello <b>{customer?.name}</b> | 
              <Link to="/home" onClick={() => this.lnkLogoutClick()}>Logout</Link> | 
              <Link to="/myprofile">My profile</Link> | 
              <Link to="/myorders">My orders</Link> {/* Cập nhật link dẫn đến trang đơn hàng */}
            </div>
          )}
        </div>

        <div className="float-right">
          <Link to="/mycart">My cart</Link> have <b>{mycart.length}</b> items
        </div>

        <div className="float-clear"></div>
      </div>
    );
  }
}

export default Inform;