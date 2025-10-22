import { FC, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "../services/authService";

const Navbar: FC = () => {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const {getUser, isLoggedIn, clearUser}=auth
    const userName=getUser()?.name|| null
    const navigate = useNavigate();
    const handleSighOut=()=>{
        clearUser();
        navigate("/dashboard");
    }
    return (
        <>
            <header className="bg-white">
                <nav className="flex justify-between items-center w-[95%]  mx-auto py-2">
                    <div>
                        <h1 className="text-3xl font-bold">LaptopShop</h1>
                    </div>
                    <div
                        className={`nav-links duration-500 md:static absolute bg-white md:min-h-fit min-h-[60vh] left-0 ${menuOpen ? "top-[55px]" : "top-[-100%]"
                            } md:w-auto w-full flex items-center px-5`}>
                        <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8">
                            <li>
                                <Link className="text-gray-500 hover:text-gray-950" to="/dashboard">Products</Link>
                            </li>
                            <li>
                                <Link className="text-gray-500 hover:text-gray-950" to="/cart">Cart</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="flex items-center gap-6">
                        {!isLoggedIn() && <button className="bg-[#a6c1ee] text-white px-5 py-2 rounded-full hover:bg-[#87acec]" onClick={()=>navigate("/login")}>Sign in</button>}
                        {isLoggedIn() && <button className="bg-[#a6c1ee] text-white px-5 py-2 rounded-full hover:bg-[#87acec]" onClick={handleSighOut}>Sign out</button>}
                        <h1>Hello! {userName}</h1>
                        <div
                            onClick={toggleMenu}
                            className="text-3xl cursor-pointer md:hidden select-none"
                        >
                            {menuOpen ? (
                                // Close icon (same as e.name = 'close')
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-8 h-8 text-gray-700"
                                >
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                // Menu icon (same as e.name = 'menu')
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-8 h-8 text-gray-700"
                                >
                                    <path d="M4 5h16" />
                                    <path d="M4 12h16" />
                                    <path d="M4 19h16" />
                                </svg>
                            )}
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default Navbar;