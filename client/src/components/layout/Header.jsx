import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

const Header = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-black text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter">NEWS<span className="text-red-600">PORTAL</span></Link>
        <nav className="flex gap-6 items-center">
          <Link to="/">Home</Link>
          <Link to="/news">News</Link>
          {userInfo ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-blue-600 px-3 py-1 rounded">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
};
export default Header;