import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase.ts'
import '../../css/shareStuffs/UserMenu.css'
import { logout } from '../../api/Auth.ts'
import placeholder from "../../images/placeholder.png";

interface UserProfile {
    username?: string;
    avatar?: string;
    email?: string;
}

export default function UserMenu() {
    const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
    const [user, setUser] = useState<UserProfile | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        let requestId = 0;

        const unsubscribe = onAuthStateChanged(
            auth,
            currentUser => {
                const currentRequestId = ++requestId;
                setAuthUser(currentUser);
                setUser(null);
                setError("");

                if (!currentUser) return;

                void getDoc(doc(db, "users", currentUser.uid))
                    .then(userSnapshot => {
                        if (!active || currentRequestId !== requestId) return;
                        if (!userSnapshot.exists()) {
                            setError("Không có hồ sơ người dùng");
                            return;
                        }

                        setUser({
                            ...userSnapshot.data() as UserProfile,
                            email: currentUser.email ?? ""
                        });
                    })
                    .catch(profileError => {
                        if (!active || currentRequestId !== requestId) return;
                        setError(profileError instanceof Error
                            ? profileError.message
                            : "Không thể tải hồ sơ người dùng");
                    });
            },
            authError => {
                if (!active) return;
                setError(authError.message);
            }
        );

        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    return (
        <div className="user-menu">
            <button
                id="dropdown-button"
                className="user-menu-trigger"
                popoverTarget="dropdown-menu"
            >                
            <span>{user?.username || authUser?.displayName || authUser?.email || 'Guest'}</span>
                <img src={user?.avatar || placeholder} className="avatar" alt="" />
            </button>

            <div id="dropdown-menu" className="user-menu-popover" popover="auto">
                <div className="user-menu-heading">
                    <img src={user?.avatar || placeholder} className="user-menu-avatar" alt="" />
                    <div className="user-menu-identity">
                        <strong>Xin chào! {user?.username || authUser?.displayName || ''}</strong>
                        <span>{user?.email || authUser?.email || 'Đăng nhập để tiếp tục'}</span>
                        {error && <span role="alert">{error}</span>}
                    </div>
                </div>

                <div className="user-menu-links">
                    {authUser == null ? <>
                        <Link to="login" className="dropdown-content dropdown-content-primary">Đăng nhập</Link>
                        <Link to="register" className="dropdown-content">Tạo tài khoản</Link>
                    </> : <>
                        <Link to="/user?type=info" className="dropdown-content">Thông tin cá nhân</Link>
                        <Link to="/user?type=order" className="dropdown-content">Đơn hàng của tôi</Link>
                        <Link to="/wallet" className="dropdown-content">Tặng thưởng & Ví</Link>
                        <Link to="/user?type=wishlist" className="dropdown-content">Trang đã thích</Link>
                        <div className="user-menu-divider" />
                        <Link to="" className="dropdown-content dropdown-content-logout" onClick={logout}>Đăng xuất</Link>
                    </>}
                </div>
            </div>
        </div>
    );
}
