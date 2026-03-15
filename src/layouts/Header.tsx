import { useState } from "react";
import { Outlet } from "react-router";
import Nav from "./Nav";

const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <div className="fixed w-full">
            <header>
                <div className="bg-[#14181c] p-4 px-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img src="src\assets\logo.png" alt="cineblau" width={50} />
                        <h1>Cineblau</h1>
                        <input type="search" placeholder="search..." className="ml-44" />
                    </div>
                    {!isLoggedIn
                        ?
                        <div>
                            <form className="flex gap-4">
                                <input type="text" placeholder="login..." />
                                <input type="password" placeholder="password..." />
                                <input type="submit" value='Login' className="bg-[#97B96A] text-white px-5" />
                            </form>
                        </div>
                        :
                        <div className="flex items-center gap-4 text-xl">
                            <h2>Welcome Back!</h2>
                            <button className="bg-[#97B96A] text-white px-5 py-1">Logoff</button>
                        </div>}
                </div>
                <Nav />
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Header;
