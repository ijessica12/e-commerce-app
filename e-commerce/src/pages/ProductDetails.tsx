import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function ProductDetails() {
    const { productId } = useParams();
    const [product, setProduct] = useState<any | undefined>()
    useEffect(() => {
        fetch(`https://api.escuelajs.co/api/v1/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.error(err))
    }, [productId])
    return (
        <div>
            <h2>Product Details</h2>
            <p>Product Id: {productId}</p>
            <p>Name: {product?.title}</p>
            <p>Price: $ {product?.price}</p>
            <p>Description: {product?.description}</p>
        </div>
    )
}

export default ProductDetails
