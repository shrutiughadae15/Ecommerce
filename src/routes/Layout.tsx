import { Outlet ,Link } from 'react-router-dom'

const Layout = () => {
    return (
        <div>
            <h1>My app</h1>
<ul>
    <li>
        <Link to={'/add-product'} >Add Product</Link>
        <Link to={'/product'} >Products</Link>
        <Link to={'/edit-product'} >Edit Product</Link>
    </li>
</ul>
            <Outlet />
        </div>
    )
}

export default Layout