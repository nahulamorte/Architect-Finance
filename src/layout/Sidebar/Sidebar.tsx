import './Sidebar.css'
import {NavLink} from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="subtitle-sidebar">
                <h3>
                    Banking services
                </h3>
                <p>
                    Precision Wealth & Cashflow
                </p>
            </div>
            <nav>
                <ul className="sidebar-list">
                    <li>
                        <NavLink to="/" end className="sidebar-item">
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/accounts" className="sidebar-item">
                            Accounts
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/transfers" className="sidebar-item">
                            Transfer
                        </NavLink>

                    </li>
                    <li>
                        <NavLink to="/cards" className="sidebar-item">
                            Cards
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/payments" className="sidebar-item">
                            Payments
                        </NavLink>
                    </li>
                    <li >
                        <NavLink to="/investiments" className="sidebar-item">
                            Investiments
                        </NavLink>
                    </li>

                </ul>
            </nav>
        </aside>
    );
}