import { NavLink } from "react-router-dom";
import styles from './NavBar.module.css';

export function NavBar() {
    return (
        <nav className={styles.nav}>
            <NavLink 
                to="/" 
                className={({ isActive }) => 
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Home
            </NavLink>
            <NavLink 
                to="/heroes" 
                className={({ isActive }) => 
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Characters
            </NavLink>
            <NavLink 
                to="/locations" 
                className={({ isActive }) => 
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Locations
            </NavLink>
            <NavLink 
                to="/episodes" 
                className={({ isActive }) => 
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Episodes
            </NavLink>
        </nav>
    );
}
