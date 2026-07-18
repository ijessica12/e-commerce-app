import useFetch from '../hook/useFetch';
import './page.css'
import { useNavigate } from 'react-router-dom';

type Category = {
    id: number;
    name: string;
    image: string;
}

function Categories() {
    const { data, loading, error } = useFetch<Category[]>('https://api.escuelajs.co/api/v1/categories')
    const navigate = useNavigate();
    if (loading) {
        return <p>Loading....</p>
    }

    if (error) {
        return <p>Error: {error}</p>
    }
    if (!data) {
        return <p>No data available</p>
    }
    return (
        <>
            <h2>Category list</h2>
            <div className='category-container'>

                {data?.map(category => (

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
