import React from 'react'
import { NavLink } from 'react-router-dom';
import "../assets/css/bootstrap.min.css"
import "../assets/css/owl.carousel.min.css"
import "../assets/css/flaticon.css"
import "../assets/css/slicknav.css"
import "../assets/css/animate.min.css"
import "../assets/css/magnific-popup.css"
import "../assets/css/fontawesome-all.min.css"
import "../assets/css/themify-icons.css"
import "../assets/css/slick.css"
import "../assets/css/nice-select.css"
import "../assets/css/style.css"
import usicon from '../assets/img/icon/header_icon.png'
import logo from '../assets/img/logo/logo.png'
import Category from '../pages/Category';

const Header = () => {



    return (
        <>
            {/* <div id="preloader-active">
                <div className="preloader d-flex align-items-center justify-content-center">
                    <div className="preloader-inner position-relative">
                        <div className="preloader-circle"></div>
                        <div className="preloader-img pere-text">
                            <img src="/assets/img/logo/logo.png" alt="" />
                        </div>
                    </div>
                </div>
            </div> */}


            <header>
                <div class="header-area">
                    <div class="main-header ">
                        <div class="header-top top-bg d-none d-lg-block">
                            <div class="container-fluid">
                                <div class="col-xl-12">
                                    <div class="row d-flex justify-content-between align-items-center">
                                        <div class="header-info-left d-flex">
                                            <div class="flag">
                                                <img src={usicon} alt="" />
                                            </div>
                                            <div class="select-this">
                                                <form action="#">
                                                    <div class="select-itms">
                                                        <select name="select" id="select1">
                                                            <option value="">USA</option>
                                                            <option value="">SPN</option>
                                                            <option value="">CDA</option>
                                                            <option value="">USD</option>
                                                        </select>
                                                    </div>
                                                </form>
                                            </div>
                                            <ul class="contact-now">
                                                <li>+777 2345 7886</li>
                                            </ul>
                                        </div>
                                        <div class="header-info-right">
                                            <ul>
                                                <li><NavLink to="login.html">My Account </NavLink></li>
                                                <li><NavLink to="product_list.html">Wish List </NavLink></li>
                                                <li><NavLink to="cart.html">Shopping</NavLink></li>
                                                <li><NavLink to="cart.html">Cart</NavLink></li>
                                                <li><NavLink to="checkout.html">Checkout</NavLink></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="header-bottom  header-sticky">
                            <div class="container-fluid">
                                <div class="row align-items-center">

                                    <div class="col-xl-1 col-lg-1 col-md-1 col-sm-3">
                                        <div class="logo">
                                            <NavLink to="index.html"><img src={logo} alt="" /></NavLink>
                                        </div>
                                    </div>
                                    <div class="col-xl-6 col-lg-8 col-md-7 col-sm-5">

                                        <div class="main-menu f-right d-none d-lg-block">
                                            <nav>
                                                <ul id="navigation">
                                                    <li><NavLink to="/">Home</NavLink></li>
                                                    <li><NavLink to="/category">Category</NavLink></li>
                                                    <li class="hot"><NavLink to="#">Latest</NavLink>
                                                        <ul class="submenu">
                                                            <li><NavLink to="product_list.html"> Product list</NavLink></li>
                                                            <li><NavLink to="single-product.html"> Product Details</NavLink></li>
                                                        </ul>
                                                    </li>
                                                    <li><NavLink to="blog.html">Blog</NavLink>
                                                        <ul class="submenu">
                                                            <li><NavLink to="blog.html">Blog</NavLink></li>
                                                            <li><NavLink to="single-blog.html">Blog Details</NavLink></li>
                                                        </ul>
                                                    </li>
                                                    <li><NavLink to="#">Pages</NavLink>
                                                        <ul class="submenu">
                                                            <li><NavLink to="login.html">Login</NavLink></li>
                                                            <li><NavLink to="cart.html">Card</NavLink></li>
                                                            <li><NavLink to="elements.html">Element</NavLink></li>
                                                            <li><NavLink to="about.html">About</NavLink></li>
                                                            <li><NavLink to="confirmation.html">Confirmation</NavLink></li>
                                                            <li><NavLink to="cart.html">Shopping Cart</NavLink></li>
                                                            <li><NavLink to="checkout.html">Product Checkout</NavLink></li>
                                                        </ul>
                                                    </li>
                                                    <li><NavLink to="/contact">Contact</NavLink></li>
                                                </ul>
                                            </nav>
                                        </div>
                                    </div>
                                    <div class="col-xl-5 col-lg-3 col-md-3 col-sm-3 fix-card">
                                        <ul class="header-right f-right d-none d-lg-block d-flex justify-content-between">
                                            <li class="d-none d-xl-block">
                                                <div class="form-box f-right ">
                                                    <input type="text" name="Search" placeholder="Search products" />
                                                    <div class="search-icon">
                                                        <i class="fas fa-search special-tag"></i>
                                                    </div>
                                                </div>
                                            </li>
                                            <li class=" d-none d-xl-block">
                                                <div class="favorit-items">
                                                    <i class="far fa-heart"></i>
                                                </div>
                                            </li>
                                            <li>
                                                <div class="shopping-card">
                                                    <NavLink to="cart.html"><i class="fas fa-shopping-cart"></i></NavLink>
                                                </div>
                                            </li>
                                            <li class="d-none d-lg-block"> <NavLink to="#" class="btn header-btn">Sign in</NavLink></li>
                                        </ul>
                                    </div>

                                    <div class="col-12">
                                        <div class="mobile_menu d-block d-lg-none"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </header>
        </>
    )
}

export default Header
