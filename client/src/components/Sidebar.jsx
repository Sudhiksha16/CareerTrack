
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    PlusCircle
} from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">

            <h2 className="logo">CareerTrack</h2>

            <p className="menu-title">MENU</p>

            <nav>
                <NavLink to="/" end className="nav-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/applications" className="nav-link">
                    <BriefcaseBusiness size={20} />
                    <span>Applications</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <PlusCircle size={18} />
                <span>Track your career journey</span>
            </div>

        </aside>
    );
}

export default Sidebar;
