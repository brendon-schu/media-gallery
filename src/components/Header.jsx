import {Link} from "react-router-dom";

const handleLogout = () => {
    localStorage.removeItem('authToken');
    window.location.reload();  // crude, but works for this case
};

const isLoggedIn = !!localStorage.getItem('authToken');

const Header = () => (

    <div className="flex bg-gray-700 text-white p-4">
        <div className="flex-1"><Link to="/">Brendon Schumacker - Art and Illustration</Link></div>
    </div>

);

export default Header;
