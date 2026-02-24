import { Outlet, NavLink } from 'react-router-dom'

export default function Layout(): JSX.Element {
  return (
    <div className="app-layout">
      <nav className="sidebar">
        <div className="logo">Archigen3D</div>
        <NavLink to="/">Library</NavLink>
        <NavLink to="/train">Train</NavLink>
        <NavLink to="/generate">Generate</NavLink>
        <NavLink to="/search">Search</NavLink>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
