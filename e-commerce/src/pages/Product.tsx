import { useEffect, useState } from 'react'
import './Categories.css'
import { useNavigate, useParams } from 'react-router-dom';
function Products() {
    const navigate = useNavigate();
    const { categoryId } = useParams();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!categoryId) return;
        fetch(`https://api.escuelajs.co/api/v1/products/?categoryId=${categoryId}`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    console.error('unexpected response');
                    setProducts([]);
                }
            })
            .finally(() => setLoading(false))
            , [categoryId]
    });
    if (loading) return <p>Loading.....</p>

    return (
        <div>
            <h2>Products</h2>
            <div className='category-container'>
                {
                    products.map((product) => (
                        <div key={product.id} className='category-card'>
                            <img src={product.images?.[0]} alt={product.title} onClick={() => navigate(`/product/${product.id}`)} />
                            <p>{product.title}</p>

                        </div>

                    ))

                }
            </div>

        </div>
    )
}

export default Products
