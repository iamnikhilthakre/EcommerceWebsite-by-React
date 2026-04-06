import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="col-xl-4 col-lg-4 col-md-6">
      <div className="single-product mb-60">
        <div className="product-img">
          <img src={product.image} alt={product.name} />

          {product.isNew && (
            <div className="new-product">
              <span>New</span>
            </div>
          )}
        </div>

        <div className="product-caption">
          <div className="product-ratting">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="far fa-star"></i>
            ))}
          </div>

          <h4>{product.name}</h4>

          <div className="price">
            <ul>
              <li>${product.price}</li>
              <li className="discount">${product.oldPrice}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;