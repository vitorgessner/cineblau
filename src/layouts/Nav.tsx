import { NavLink } from "react-router";

const Nav = () => {
    return (
        <nav className="bg-[#2B333C] p-1">
            <ul className="flex justify-around mx-100 text-xl">
                <li>
                    <NavLink to='/'>Em cartaz</NavLink>
                </li>
                <li>
                    <NavLink to='/sessions'>Sessões</NavLink>
                </li>
                <li>
                    <NavLink to='/rooms'>Salas</NavLink>
                </li>
                <li>
                    <NavLink to='/soon'>Em breve</NavLink>
                </li>
                <li>
                    <NavLink to='/reruns'>Reprises</NavLink>
                </li>
                <li>
                    <NavLink to='/contact'>Contato</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Nav;