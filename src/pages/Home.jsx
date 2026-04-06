import React, { useEffect } from 'react'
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
import herobgimg from '../assets/img/hero/h1_hero.jpg'
import heroimg from '../assets/img/hero/hero_man.png'
import cat1 from '../assets/img/categori/cat1.jpg'
import cat2 from '../assets/img/categori/cat2.jpg'
import cat3 from '../assets/img/categori/cat3.jpg'
import { useState } from "react";
import products from "../layout/card";
import ProductCard from "../layout/productCart";
import bestman from '../assets/img/categori/card-man.png'
import bestbg from '../assets/img/categori/card.png'
import bestcard from '../assets/img/categori/card-shape.png'
import bestLeftimg from '../assets/img/collection/collection1.png'
import bestMidimg from '../assets/img/collection/collection2.png'
import bestright1 from '../assets/img/collection/collection3.png'
import bestright2 from '../assets/img/collection/collection4.png'
import bestright3 from '../assets/img/collection/collection5.png'
import latestbg from '../assets/img/collection/latest-offer.png'
import Swiper from 'swiper';
import swiperimg1 from '../assets/img/gallery/gallery1.jpg'
import swiperimg2 from '../assets/img/gallery/gallery2.jpg'
import swiperimg3 from '../assets/img/gallery/gallery3.jpg'
import swiperimg4 from '../assets/img/gallery/gallery4.jpg'
import swiperimg5 from '../assets/img/gallery/gallery5.jpg'
import { Autoplay } from 'swiper/modules';





const Home = () => {
    const [activeTab, setActiveTab] = useState("all");

    const filteredProducts =
        activeTab === "all"
            ? products
            : products.filter((p) => p.category === activeTab);

        const swiperImages = [
            swiperimg1,
            swiperimg2,
            swiperimg3,
            swiperimg4,
            swiperimg5,
            swiperimg2,
            swiperimg1,
            swiperimg5,
            swiperimg3,
            swiperimg2,
            swiperimg1,
            swiperimg4,
            swiperimg5
        ];


        useEffect(() => {
            const swiper = new Swiper(".mySwiper", {
                modules: [Autoplay],
                slidesPerView: 1,
                spaceBetween: 0,
                loop: true,

                autoplay: {
                    delay: 1000,
                    disableOnInteraction: false,
                },

                breakpoints: {
                    640: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 4,
                    },
                    1024: {
                        slidesPerView: 6,
                    },
                },
            });



            return () => swiper.destroy();
    }, []); return (
        <>
            <div class="slider-area ">
                <div class="slider-active">

                    <div
                        className="single-slider slider-height"
                        style={{ backgroundImage: `url(${herobgimg})` }}
                    >
                        <div class="container">
                            <div class="row d-flex align-items-center justify-content-between">
                                <div class="col-xl-6 col-lg-6 col-md-6 col-sm-6 d-none d-md-block">
                                    <div class="hero__img" data-animation="bounceIn" data-delay=".4s">
                                        <img src={heroimg} alt="" />
                                    </div>
                                </div>
                                <div class="col-xl-5 col-lg-5 col-md-5 col-sm-8">
                                    <div class="hero__caption">
                                        <span data-animation="fadeInRight" data-delay=".4s">60% Discount</span>
                                        <h1 data-animation="fadeInRight" data-delay=".6s">Winter <br /> Collection</h1>
                                        <p data-animation="fadeInRight" data-delay=".8s">Best Cloth Collection By 2020!</p>

                                        <div class="hero__btn" data-animation="fadeInRight" data-delay="1s">
                                            <a href="industries.html" class="btn hero-btn">Shop Now</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <section class="category-area section-padding30">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="section-tittle text-center mb-85">
                                <h2>Shop by Category</h2>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-xl-4 col-lg-6">
                            <div class="single-category mb-30">
                                <div class="category-img">
                                    <img src={cat1} alt="" />
                                    <div class="category-caption">
                                        <h2>Owmen`s</h2>
                                        <span class="best"><a href="#">Best New Deals</a></span>
                                        <span class="collection">New Collection</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-6">
                            <div class="single-category mb-30">
                                <div class="category-img text-center">
                                    <img src={cat2} alt="" />
                                    <div class="category-caption">
                                        <span class="collection">Discount!</span>
                                        <h2>Winter Cloth</h2>
                                        <p>New Collection</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-6">
                            <div class="single-category mb-30">
                                <div class="category-img">
                                    <img src={cat3} alt="" />
                                    <div class="category-caption">
                                        <h2>Man`s Cloth</h2>
                                        <span class="best"><a href="#">Best New Deals</a></span>
                                        <span class="collection">New Collection</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ------------- SHOPPING CART ------------- */}
            <section className="latest-product-area padding-bottom">
                <div className="container">

                    <div className="row product-btn d-flex justify-content-between align-items-center">

                        <div class="col-xl-4 col-lg-5 col-md-5">

                            <div className="section-tittle mb-30">
                                <h2>Latest Products</h2>
                            </div>
                        </div>

                        <div className="col-xl-8 text-end">

                            <button onClick={() => setActiveTab("all")} className="btn btn-light mx-2">
                                All
                            </button>

                            <button onClick={() => setActiveTab("new")} className="btn btn-light mx-2">
                                New
                            </button>

                            <button onClick={() => setActiveTab("featured")} className="btn btn-light mx-2">
                                Featured
                            </button>

                            <button onClick={() => setActiveTab("offer")} className="btn btn-light mx-2">
                                Offer
                            </button>

                        </div>
                    </div>

                    <div className="row">

                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
            <div class="best-product-area lf-padding">
                <div class="product-wrapper bg-height" style={{ backgroundImage: `url(${bestbg})` }}>
                    <div class="container position-relative">
                        <div class="row justify-content-between align-items-end">
                            <div class="product-man position-absolute  d-none d-lg-block">
                                <img src={bestman} alt="" />
                            </div>
                            <div class="col-xl-2 col-lg-2 col-md-2 d-none d-lg-block">
                                <div class="vertical-text">
                                    <span>Manz</span>
                                </div>
                            </div>
                            <div class="col-xl-8 col-lg-8">
                                <div class="best-product-caption">
                                    <h2>Find The Best Product<br /> from Our Shop</h2>
                                    <p>Designers who are interesten creating state ofthe.</p>
                                    <a href="#" class="black-btn">Shop Now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="shape bounce-animate d-none d-md-block">
                    <img src={bestcard} alt="" />
                </div>
            </div>


            <div class="best-collection-area section-padding2">
                <div class="container">
                    <div class="row d-flex justify-content-between align-items-end">

                        <div class="col-xl-4 col-lg-4 col-md-6">
                            <div class="best-left-cap">
                                <h2>Best Collection of This Month</h2>
                                <p>Designers who are interesten crea.</p>
                                <a href="#" class="btn shop1-btn">Shop Now</a>
                            </div>
                            <div class="best-left-img mb-30 d-none d-sm-block">
                                <img src={bestLeftimg} alt="" />
                            </div>
                        </div>

                        <div class="col-xl-2 col-lg-2 d-none d-lg-block">
                            <div class="best-mid-img mb-30 ">
                                <img src={bestMidimg} alt="" />
                            </div>
                        </div>

                        <div class="col-xl-4 col-lg-6 col-md-6">
                            <div class="best-right-cap ">
                                <div class="best-single mb-30">
                                    <div class="single-cap">
                                        <h4>Menz Winter<br /> Jacket</h4>
                                    </div>
                                    <div class="single-img">
                                        <img src={bestright1} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div class="best-right-cap">
                                <div class="best-single mb-30">
                                    <div class="single-cap active">
                                        <h4>Menz Winter<br />Jacket</h4>
                                    </div>
                                    <div class="single-img">
                                        <img src={bestright2} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div class="best-right-cap">
                                <div class="best-single mb-30">
                                    <div class="single-cap">
                                        <h4>Menz Winter<br /> Jacket</h4>
                                    </div>
                                    <div class="single-img">
                                        <img src={bestright3} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="latest-wrapper lf-padding">
                <div class="latest-area latest-height d-flex align-items-center"
                    style={{ backgroundImage: `url(${latestbg})` }}>
                    <div class="container">
                        <div class="row d-flex align-items-center">
                            <div class="col-xl-5 col-lg-5 col-md-6 offset-xl-1 offset-lg-1">
                                <div class="latest-caption">
                                    <h2>Get Our<br />Latest Offers News</h2>
                                    <p>Subscribe news letter</p>
                                </div>
                            </div>
                            <div class="col-xl-5 col-lg-5 col-md-6 ">
                                <div class="latest-subscribe">
                                    <form action="#">
                                        <input type="email" placeholder="Your email here" />
                                        <button>Shop Now</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="man-shape">
                        <img src="assets/img/collection/latest-man.png" alt="" />
                    </div>
                </div>
            </div>
            <div class="shop-method-area section-padding30">
                <div class="container">
                    <div class="row d-flex justify-content-between">
                        <div class="col-xl-3 col-lg-3 col-md-6">
                            <div class="single-method mb-40">
                                <i class="ti-package"></i>
                                <h6>Free Shipping Method</h6>
                                <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-3 col-md-6">
                            <div class="single-method mb-40">
                                <i class="ti-unlock"></i>
                                <h6>Secure Payment System</h6>
                                <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-3 col-md-6">
                            <div class="single-method mb-40">
                                <i class="ti-reload"></i>
                                <h6>Secure Payment System</h6>
                                <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="swiper mySwiper">
                <div className="swiper-wrapper d-flex">

                    {swiperImages.map((img, index) => (
                        <div className="swiper-slide position-relative" key={index}>
                            <img src={img} alt="" />

                            <div className="hiding">
                                <i className="fa-brands fa-instagram"></i>
                                <h5>Shop Now</h5>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </>
    )
}

export default Home
