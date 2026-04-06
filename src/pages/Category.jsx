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
import { useState } from "react";
import products from "../layout/card";
import ProductCard from "../layout/productCart";
import latestbg from '../assets/img/collection/latest-offer.png'
import Swiper from 'swiper';
import swiperimg1 from '../assets/img/gallery/gallery1.jpg'
import swiperimg2 from '../assets/img/gallery/gallery2.jpg'
import swiperimg3 from '../assets/img/gallery/gallery3.jpg'
import swiperimg4 from '../assets/img/gallery/gallery4.jpg'
import swiperimg5 from '../assets/img/gallery/gallery5.jpg'
import catbgimg from '../assets/img/hero/category.jpg'
import { Autoplay } from 'swiper/modules';

const Category = () => {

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
    }, []);


    return (
        <>

            <div class="slider-area ">
                <div class="single-slider slider-height2 d-flex align-items-center mb-5"
                    style={{ backgroundImage: `url(${catbgimg})` }}>
                    <div class="container">
                        <div class="row">
                            <div class="col-xl-12">
                                <div class="hero-cap text-center">
                                    <h2>Product Category</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <section className="latest-product-area padding-bottom " style={{ marginTop: "150px" }}>
                <div className="container">

                    <div className="row product-btn d-flex justify-content-between align-items-center">
                        <div className="col-xl-5 text-end">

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

export default Category
