import axios from 'axios';
import React, { Component } from 'react';
import withRouter from '../utils/withRouter';
import MyContext from '../contexts/MyContext'; // 1. Import Context

class ProductDetail extends Component {
  static contextType = MyContext; // 2. Kết nối với MyContext để dùng this.context

  constructor(props) {
    super(props);
    this.state = {
      product: null,
      txtQuantity: 1 // 3. Khởi tạo trạng thái cho ô nhập số lượng
    };
  }

  // ===== EVENT HANDLERS =====
  btnAdd2CartClick(e) {
    e.preventDefault();
    const product = this.state.product;
    const quantity = parseInt(this.state.txtQuantity);

    if (quantity > 0) {
      const mycart = this.context.mycart;
      // Kiểm tra xem sản phẩm đã tồn tại trong giỏ hàng chưa
      const index = mycart.findIndex(x => x.product._id === product._id);

      if (index === -1) { 
        // Nếu chưa có, thêm mới
        const newItem = { product: product, quantity: quantity };
        mycart.push(newItem);
      } else { 
        // Nếu đã có, tăng số lượng lên
        mycart[index].quantity += quantity;
      }

      this.context.setMycart(mycart);
      alert('OK BABY!');
    } else {
      alert('Please input quantity');
    }
  }

  render() {
    const prod = this.state.product;

    if (prod != null) {
      return (
        <div className="align-center">
          <h2 className="text-center">PRODUCT DETAILS</h2>
          <figure className="caption-right">
            <img
              src={"data:image/jpg;base64," + prod.image}
              width="400"
              height="400"
              alt={prod.name}
            />
            <figcaption>
              <form>
                <table>
                  <tbody>
                    <tr>
                      <td align="right">ID:</td>
                      <td>{prod._id}</td>
                    </tr>
                    <tr>
                      <td align="right">Name:</td>
                      <td>{prod.name}</td>
                    </tr>
                    <tr>
                      <td align="right">Price:</td>
                      <td>{prod.price}</td>
                    </tr>
                    <tr>
                      <td align="right">Category:</td>
                      <td>{prod.category.name}</td>
                    </tr>
                    <tr>
                      <td align="right">Quantity:</td>
                      <td>
                        <input 
                          type="number" 
                          min="1" 
                          max="99" 
                          value={this.state.txtQuantity} 
                          onChange={(e) => { this.setState({ txtQuantity: e.target.value }) }} 
                        />
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <input 
                          type="submit" 
                          value="ADD TO CART" 
                          onClick={(e) => this.btnAdd2CartClick(e)} 
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </form>
            </figcaption>
          </figure>
        </div>
      );
    }
    return <div />;
  }

  componentDidMount() {
    const params = this.props.params;
    this.apiGetProduct(params.id);
  }

  // ===== API =====
  apiGetProduct(id) {
    axios.get('/api/customer/products/' + id)
      .then((res) => {
        this.setState({ product: res.data });
      })
      .catch((err) => {
        console.error("Error loading product:", err);
      });
  }
}

export default withRouter(ProductDetail);