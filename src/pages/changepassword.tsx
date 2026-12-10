import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/changepassword.css";

export default function ChangePassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp");
            return;
        }

        navigate("/login");
    };

    return (
        <div className="change-password-page">
            <form className="change-password-card" onSubmit={handleSubmit}>
                <h1>Đổi mật khẩu</h1>
                <p className="change-password-intro">Nhập mật khẩu mới và xác nhận lại.</p>

                <label htmlFor="new-password">Mật khẩu mới</label>
                <input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    required
                />

                <label htmlFor="confirm-new-password">Xác nhận mật khẩu</label>
                <input
                    id="confirm-new-password"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={event => setConfirmPassword(event.target.value)}
                    required
                />

                {error && <p className="change-password-error" role="alert">{error}</p>}

                <button type="submit">Xác nhận</button>
                <p className="change-password-login"><Link to="/login">Quay lại đăng nhập</Link></p>
            </form>
        </div>
    );
}
