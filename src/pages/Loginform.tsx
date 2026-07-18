import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import './page.css'

export default function Loginform() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState<string>("");
    const [password, setpassword] = useState<string>("");
    const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }
    const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setpassword(value);
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email || !password) {
            alert("all field required");
            return;
        }
        try {
            const res = await fetch('https://api.escuelajs.co/api/v1/users');
            const data = await res.json();
            console.log(data);
            const foundUser = data.find(
                (user: { email: string; password: string }) =>
                    user.email === email && user.password === password);
            if (foundUser) {
                login(foundUser);
                navigate("/categories");
            } else {
                alert("Invalid credentials");
            }
        } catch (error) {
            console.error("Login error:", error);
        }


    }
    return (
        <>
            <form onSubmit={handleSubmit} className="login-container">
                <label htmlFor="email" className="login-label">Email</label>
                <input type="text" name="email" value={email} onChange={handleEmail} className="login-input" />
                <label htmlFor="password" className="login-label">Password</label>
                <input type="password" name="password" value={password} onChange={handlePassword} className="login-input" />
                <button type="submit" className="login-button">Login</button>
            </form>
        </>
    )

}