import React, { useEffect, useRef, useState } from "react";
import styles from "./Navbar.module.css";

/**
 * Minimal, modern top navigation bar.
 * - Sticky positioning
 * - Responsive: collapses links + user menu into a mobile menu
 * - Preserves existing auth behavior by reading user from localStorage and
 *   invoking the provided onLogout callback.
 */

// PUBLIC_INTERFACE
function Navbar({ onLogout, active = "home", onNavigate }) {
  /** This is a public component used by pages to render the top navigation. */
  const user =
    JSON.parse(localStorage.getItem("user"))?.username ||
    JSON.parse(localStorage.getItem("user"))?.email ||
    "User";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const navigate = (key) => {
    // Close mobile menu when navigating.
    setMobileOpen(false);

    // If caller provides navigation handler, delegate to it; otherwise do nothing.
    // This intentionally avoids introducing new routes.
    if (typeof onNavigate === "function") onNavigate(key);
  };

  const onKeyActivate = (e, fn) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <button
            type="button"
            className={styles.brand}
            onClick={() => navigate("home")}
            aria-label="Go to Home"
            title="Home"
          >
            <span className={styles.brandMark}>Task</span>
            <span className={styles.brandText}>Book</span>
          </button>

          <nav className={styles.links} aria-label="Primary navigation">
            <button
              type="button"
              className={`${styles.link} ${active === "home" ? styles.active : ""}`}
              onClick={() => navigate("home")}
            >
              Home
            </button>
            <button
              type="button"
              className={`${styles.link} ${active === "tasks" ? styles.active : ""}`}
              onClick={() => navigate("tasks")}
            >
              Tasks
            </button>
          </nav>
        </div>

        <div className={styles.right}>
          {/* Desktop user menu */}
          <div className={styles.userMenu} ref={userMenuRef}>
            <button
              type="button"
              className={styles.userButton}
              onClick={() => setUserMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={userMenuOpen}
              title={user}
            >
              <span className={styles.avatar} aria-hidden="true">
                {String(user).trim().slice(0, 1).toUpperCase()}
              </span>
              <span className={styles.userName}>{user}</span>
              <span className={styles.caret} aria-hidden="true">
                ▾
              </span>
            </button>

            {userMenuOpen && (
              <div className={styles.dropdown} role="menu" aria-label="User menu">
                <div className={styles.dropdownHeader}>
                  Signed in as <strong className={styles.dropdownStrong}>{user}</strong>
                </div>
                <div className={styles.dropdownDivider} />
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={() => {
                    setUserMenuOpen(false);
                    if (typeof onLogout === "function") onLogout();
                  }}
                  role="menuitem"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span className={styles.bars} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className={styles.mobilePanel} role="dialog" aria-label="Mobile navigation">
          <div className={styles.mobileLinks}>
            <div
              className={styles.mobileItem}
              role="button"
              tabIndex={0}
              onClick={() => navigate("home")}
              onKeyDown={(e) => onKeyActivate(e, () => navigate("home"))}
            >
              Home
            </div>
            <div
              className={styles.mobileItem}
              role="button"
              tabIndex={0}
              onClick={() => navigate("tasks")}
              onKeyDown={(e) => onKeyActivate(e, () => navigate("tasks"))}
            >
              Tasks
            </div>
          </div>

          <div className={styles.mobileFooter}>
            <div className={styles.mobileUser}>
              <span className={styles.avatar} aria-hidden="true">
                {String(user).trim().slice(0, 1).toUpperCase()}
              </span>
              <div className={styles.mobileUserMeta}>
                <div className={styles.mobileUserLabel}>Signed in</div>
                <div className={styles.mobileUserName}>{user}</div>
              </div>
            </div>

            <button
              type="button"
              className={styles.mobileLogout}
              onClick={() => {
                setMobileOpen(false);
                if (typeof onLogout === "function") onLogout();
              }}
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
