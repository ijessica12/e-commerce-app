import './page.css'
import useFetch from '../hook/useFetch';
import { useNavigate, useParams } from 'react-router-dom';

type Product = {
    id: number;
    title: string;
    images: string[];
    price: number;
}

function Products() {
    const navigate = useNavigate();
    const { categoryId } = useParams();
    const { data, loading, error } = useFetch<Product[]>(`https://api.escuelajs.co/api/v1/products/?categoryId=${categoryId}`)

    if (loading) return <p>Loading.....</p>
    if (error) return <p>Error : {error}</p>
    return (
        <div>
            <button onClick={(() => { navigate(-1) })} className='category-container-button'>Back</button>
            <h2>Products</h2>
            <div className='category-container'>
                {data?.map((product: Product) => (
                    <div key={product.id} className='category-card'>
                        <img src={product.images?.[0]} alt={product.title} onClick={() => navigate(`/products/${product.id}`)} />
                        <p>{product.title}</p>
                        <p>${product.price.toFixed(2)}</p>

                    </div>

                ))

                }
            </div>

        </div >
    )
}

export default Products
