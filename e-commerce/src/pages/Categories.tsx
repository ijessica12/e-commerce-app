import { useState, useEffect } from 'react'
import './Categories.css'
import { useNavigate } from 'react-router-dom';
function Categories() {
    const [data, setData] = useState<any[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const navigate = useNavigate();
    useEffect(() => {
        fetch('https://api.escuelajs.co/api/v1/categories')
            .then(res => res.json())
            .then(data => setData(data))
            .catch(err => setError(err))

    }, [])
    return (
        <>
            <h2>Category list</h2>
            <div className='category-container'>

                {error ? <p>Error: {error.message}</p> : data.map(category => (

                    <div key={category.id} className='category-card'>
                        <img src={category.image} alt={category.name} onClick={() => navigate(`/categories/${category.id}`)} />
                        <p>{category.name}</p>
                    </div>

                ))}
            </div>
        </>
    )
}

export default Categories
