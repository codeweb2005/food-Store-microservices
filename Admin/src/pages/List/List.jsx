import React, { useEffect, useState } from 'react'

const ListItem = ({ item, url, currency, removeFood }) => {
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
    <div className='list-table-format'>
      <img src={imageData} alt={item.name} />
      <p>{item.name}</p>
      <p>{item.category}</p>
      <p>{currency}{item.price}</p>
      <p className='cursor' onClick={() => removeFood(item._id)}>x</p>
    </div>
  );
};
import './List.css'
import { url, currency } from '../../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';

const List = () => {

  const [list, setList] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`)
    if (response.data.success) {
      setList(response.data.data);
    }
    else {
      toast.error("Error")
    }
  }

  const removeFood = async (foodId) => {
    const response = await axios.post(`${url}/api/food/remove`, {
      id: foodId
    })
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message);
    }
    else {
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList();
  }, [])

  return (
    <div className='list add flex-col'>
      <p>All Foods List</p>
      <div className='list-table'>
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return <ListItem key={index} item={item} url={url} currency={currency} removeFood={removeFood} />
        })}
      </div>
    </div>
  )
}

export default List
