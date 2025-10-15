import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './Home.css';

function Home() {
    const [products, setProducts] = useState([]);

    async function fetchData() {
        let response = await axios.get("https://fakestoreapi.com/products");
        console.log(response.data);
        setProducts(response.data);
    }
    useEffect(() => {
        fetchData();
    }, []);
    return (
        <div className='home'>
            <h2>Our Products</h2>
            <div className='product-grid'>
                {products.map((item) => {
                   return <ProductCard key={item.id} product={item} />
                })}
            </div>
        </div>
    );
}

export default Home;











