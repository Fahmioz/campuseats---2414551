import { NavLink } from 'react-router'
import { signOut } from 'firebase/auth'
import { useCart } from '../hooks/useCart.js'
import { auth } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {
  const { count } = useCart()
  const { user, role, loading } = useAuth()
  const { canInstall, install } = useInstallPrompt()

  return (
    <header className="header">
      <NavLink to="/" className="logo-link">
        <h1 className="logo">CampusEats</h1>
      </NavLink>
      <nav className="nav">
        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}
        <NavLink to="/" end>Vendors</NavLink>
        {!loading && user && (
          <>
            <NavLink to="/orders">My Orders</NavLink>
            <NavLink to="/cart" className="cart">
              Cart <span className="badge">{count}</span>
            </NavLink>
            {role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}
            {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
            {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
            <span className="user-name">
              {user.displayName || user.email}{role ? ` (${role})` : ''}
            </span>
            <button className="link" type="button" onClick={() => signOut(auth)}>Log out</button>
          </>
        )}
        {!loading && !user && <NavLink to="/login">Log in</NavLink>}
      </nav>
    </header>
  )
}

export default Header
