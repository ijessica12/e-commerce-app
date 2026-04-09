
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom';
import './navbar.css'

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true })
    };

    return (
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#eee' }}>

            <div>
                <Link to='/categories' style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }} >E-commerce App</Link>
            </div>
            <div>
                {user && (
                    <>
                        <span style={{ marginRight: "30px" }}>
                            {user.email}
                        </span>
                        <button onClick={handleLogout} className='nav-button'>Logout</button>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar
