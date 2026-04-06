// import React from 'react'
// import { NavLink } from 'react-router-dom';
// import logo from '../assets/images/logo.png'
// import '../assets/style.css'

// const Head = () => {


//     return (
//         <>
//             <header className="sticky-top pt-3">
//                 <div className="navbar navbar-expand-lg">
//                     <div className="container-fluid">

//                         {/* Logo */}
//                         <div className="col-lg-2">
//                             <NavLink className="navbar-brand" to="#">
//                                 <img src={logo} alt="Logo" width={100} />
//                             </NavLink>
//                         </div>


//                         <button
//                             className="navbar-toggler"
//                             type="button"
//                             data-bs-toggle="collapse"
//                             data-bs-target="#mainNavbar"
//                             aria-controls="mainNavbar"
//                             aria-expanded="false"
//                             aria-label="Toggle navigation"
//                         >
//                             <span className="navbar-toggler-icon"></span>
//                         </button>

//                         {/* Navbar Content */}
//                         <div className="collapse navbar-collapse" id="mainNavbar">

//                             {/* Left Menu */}
//                             <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-auto">

//                                 <li className="nav-item me-4">
//                                     <NavLink className="nav-link" to="">Home</NavLink>
//                                 </li>

//                                 <li className="nav-item me-4">
//                                     <NavLink className="nav-link" to="">Category</NavLink>
//                                 </li>

//                                 {/* Latest Dropdown */}
//                                 <li className="nav-item me-4 dropdown">
//                                     <NavLink
//                                         className="nav-link dropdown-toggle"
//                                         to="#"
//                                         role="button"
//                                         data-bs-toggle="dropdown"
//                                     >
//                                         Latest
//                                     </NavLink>
//                                     <ul className="dropdown-menu">
//                                         <li>
//                                             <NavLink className="dropdown-item" to="#">
//                                                 Product List
//                                             </NavLink>
//                                         </li>
//                                         <li>
//                                             <NavLink className="dropdown-item" to="#">
//                                                 Product Details
//                                             </NavLink>
//                                         </li>
//                                     </ul>
//                                 </li>

//                                 {/* Blog Dropdown */}
//                                 <li className="nav-item me-4 dropdown">
//                                     <NavLink
//                                         className="nav-link dropdown-toggle"
//                                         to="#"
//                                         role="button"
//                                         data-bs-toggle="dropdown"
//                                     >
//                                         Blog
//                                     </NavLink>
//                                     <ul className="dropdown-menu">
//                                         <li>
//                                             <NavLink className="dropdown-item" to="#">
//                                                 Blog
//                                             </NavLink>
//                                         </li>
//                                         <li>
//                                             <NavLink className="dropdown-item" to="#">
//                                                 Blog Details
//                                             </NavLink>
//                                         </li>
//                                     </ul>
//                                 </li>

//                                 {/* Pages Dropdown */}
//                                 <li className="nav-item dropdown">
//                                     <NavLink
//                                         className="nav-link dropdown-toggle"
//                                         to="#"
//                                         role="button"
//                                         data-bs-toggle="dropdown"
//                                         aria-expanded="false"
//                                     >
//                                         Pages
//                                     </NavLink>

//                                     <ul className="dropdown-menu">
//                                         <li><NavLink className="dropdown-item" to="#">Login</NavLink></li>
//                                         <li><NavLink className="dropdown-item" to="#">Cart</NavLink></li>
//                                         <li><NavLink className="dropdown-item" to="#">Element</NavLink></li>
//                                         <li><NavLink className="dropdown-item" to="#">About</NavLink></li>
//                                         <li><NavLink className="dropdown-item" to="#">Confirmation</NavLink></li>
//                                         <li><NavLink className="dropdown-item" to="#">Product Checkout</NavLink></li>
//                                     </ul>
//                                 </li>

//                                 <li className="nav-item ms-4">
//                                     <NavLink className="nav-link" to="#">Contact</NavLink>
//                                 </li>

//                             </ul>

//                             {/* Right Side */}
//                             <div className="col-lg-5 d-flex align-items-center gap-3">

//                                 {/* Search */}
//                                 <div className="d-none d-xl-block">
//                                     <div className="input-group">
//                                         <input
//                                             type="text"
//                                             className="form-control rounded-pill "
//                                             placeholder="Search products"
//                                         />
//                                         <button className="btn " type="button">
//                                             <i className="fas fa-search"></i>
//                                         </button>
//                                     </div>
//                                 </div>

//                                 {/* Wishlist */}
//                                 <NavLink to="#" className="text-dark d-none d-xl-block">
//                                     <i className="far fa-heart fs-5"></i>
//                                 </NavLink>

//                                 {/* Cart */}
//                                 <NavLink to="#" className="text-dark">
//                                     <i className="fas fa-shopping-cart fs-5"></i>
//                                 </NavLink>

//                                 {/* Sign In */}
//                                 <NavLink to="#" className="btn btn-primary d-none d-lg-inline">
//                                     Sign In
//                                 </NavLink>

//                             </div>

//                         </div>
//                     </div>
//                 </div>
//             </header>
//         </>
//     )
// }

// export default Head
