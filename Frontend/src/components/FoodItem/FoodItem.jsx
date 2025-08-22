import React, { useContext, useState, useEffect } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext';

const FoodItem = ({ image, name, price, desc , id }) => {

    const [itemCount, setItemCount] = useState(0);
    const [imageData, setImageData] = useState('/placeholder.png');
    const {cartItems,addToCart,removeFromCart,url,currency} = useContext(StoreContext);

    useEffect(() => {
        const fetchImage = async () => {
            try {
                const response = await fetch(`${url}/api/food/image/${id}`);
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
        if (id) fetchImage();
    }, [id, url]);

    return (
        <div className='food-item'>
            <div className='food-item-img-container'>
                <img className='food-item-image' src={imageData} alt={name} />
                {!cartItems[id]
                ?<img className='add' onClick={() => addToCart(id)} src={assets.add_icon_white} alt="" />
                :<div className="food-item-counter">
                        <img src={assets.remove_icon_red} onClick={()=>removeFromCart(id)} alt="" />
                        <p>{cartItems[id]}</p>
                        <img src={assets.add_icon_green} onClick={()=>addToCart(id)} alt="" />
                    </div>
                }
            </div>
            <div className="food-item-info">
                <div className="food-item-name-rating">
                    <p>{name}</p> <img src={assets.rating_starts} alt="" />
                </div>
                <p className="food-item-desc">{desc}</p>
                <p className="food-item-price">{currency}{price}</p>
            </div>
        </div>
    )
}

export default FoodItem
