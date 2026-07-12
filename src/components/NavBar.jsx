import { NavLink, useLocation } from 'react-router-dom'


const linkClass = (active) =>
    `font-mono text-xs uppercase tracking-[0.1em] px-3 py-2 rounded transition-colors ${active ? "text-ivory" : "text-faint hover:text-muted"
    }`
function NavBar() {
    const { pathname } = useLocation();
    const onCatalog = pathname === "/" || pathname.startsWith("/product");

    return (
        <header className='sticky top-0 z-20 backdrop-blur bg-[#2A7A9d] border-b border-line'>
            <div className='max-w-6xl mx-auto px-6 h-16 flex items-center justify-between'>
                <NavLink to="/" className="flex items-center gap-2 text-ivory">
                    {/* <span className='text-[#B3D7E0]'>
                        
                    </span> */}
                    <span className='font-display font-semibold text-lg tracking-tight'>
                        Asia Farma
                    </span>
                </NavLink>

                <nav className="flex items-center gap-1">
                    <NavLink to="/" className={linkClass(onCatalog)}>
                        HOME
                    </NavLink>
                    <NavLink to="/purchase" className={linkClass(pathname === "/purchase")}>
                        Purchases
                    </NavLink>

                </nav>
            </div>
        </header>
    )
}

export default NavBar