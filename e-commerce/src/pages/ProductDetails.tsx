import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './page.css'
function ProductDetails() {
    const { productId } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<any | undefined>()
    useEffect(() => {
        fetch(`https://api.escuelajs.co/api/v1/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.error(err))
    }, [productId])
    return (
        <div className='detail-container'>
            <button onClick={(() => { navigate(-1) })}>Back</button>
            <h2>Product Details</h2>
            <p><span>Product Id:</span> {productId}</p>
            <p><span>Name:</span> {product?.title}</p>
            <p><span>Price:</span> $ {product?.price}</p>
            <p><span>Description:</span> {product?.description}</p>
        </div>
    )
}

export default ProductDetails
