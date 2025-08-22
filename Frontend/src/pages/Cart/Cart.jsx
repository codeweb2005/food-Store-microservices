import React, { useContext, useState, useEffect } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';

const CartItem = ({ item, cartItems, removeFromCart, currency, url }) => {
  const [imageData, setImageData] = useState('/placeholder.png');

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await fetch(`${url}/api/food/image/${item._id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.image) {
            setImageData(data.image);
          }
        }
      } catch (error) {
        console.log('Error fetching image:', error);
      }
    };
    fetchImage();
  }, [item._id, url]);

  return (
    <div>
      <div className="cart-items-title cart-items-item">
        <img src={imageData} alt={item.name} />
        <p>{item.name}</p>
        <p>{currency}{item.price}</p>
        <div>{cartItems[item._id]}</div>
        <p>{currency}{item.price*cartItems[item._id]}</p>
        <p className='cart-items-remove-icon' onClick={()=>removeFromCart(item._id)}>x</p>
      </div>
      <hr />
    </div>
  );
};

const Cart = () => {

  const {cartItems, food_list, removeFromCart,getTotalCartAmount,url,currency,deliveryCharge} = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id]>0) {
            return <CartItem key={index} item={item} cartItems={cartItems} removeFromCart={removeFromCart} currency={currency} url={url} />
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details"><p>Subtotal</p><p>{currency}{getTotalCartAmount()}</p></div>
            <hr />
            <div className="cart-total-details"><p>Delivery Fee</p><p>{currency}{getTotalCartAmount()===0?0:deliveryCharge}</p></div>
            <hr />
            <div className="cart-total-details"><b>Total</b><b>{currency}{getTotalCartAmount()===0?0:getTotalCartAmount()+deliveryCharge}</b></div>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='promo code'/>
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
