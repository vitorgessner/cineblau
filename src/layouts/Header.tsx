import { useState } from "react";
import { Outlet } from "react-router";
import Nav from "./Nav";

const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <div className="w-full min-h-screen bg-linear-180 from-[#1e252c] to-[#14181c] flex flex-col">
            <header className="fixed w-full">
                <div className="bg-[#14181c] p-4 px-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img src="src\assets\logo.png" alt="cineblau" width={50} />
                        <h1>Cineblau</h1>
                        <input type="search" placeholder="search..." className="ml-44 bg-[#2B333C] placeholder:text-gray-300" />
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

            <main className="grow flex justify-center">
                <Outlet />
            </main>
        </div>
    )
}

export default Header;
