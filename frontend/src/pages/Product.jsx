
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addtoCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId]);

  const handleAddToCart = () => {

    if (!size) {
      alert('Please select a size');
      return;
    }

    addtoCart(productData._id, size);
  };

  return productData ? (

    <div className='border-t pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/* Product data */}
      <div className='flex gap-12 flex-col sm:flex-row'>

        {/* Product images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>

          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-start sm:w-[18.7%] w-full gap-3'>

            {
              productData.image.map((item, index) => (
                <img
                  onClick={() => setImage(item)}
                  src={item}
                  key={index}
                  className={`w-[24%] sm:w-full sm:mb-2 flex-shrink-0 cursor-pointer rounded-lg border transition-all duration-300 hover:opacity-80 ${image === item ? 'border-black' : 'border-gray-100'}`}
                  alt=""
                />
              ))
            }

          </div>

          <div className='w-full sm:w-[80%] bg-gray-50 rounded-xl overflow-hidden'>
            <img
              className='w-full h-auto object-cover hover:scale-105 transition-transform duration-500'
              src={image}
              alt=""
            />
          </div>

        </div>

        {/* Product info */}
        <div className='flex-1 sm:pt-2'>

          <h1 className='font-semibold text-2xl sm:text-3xl text-gray-800 tracking-tight'>
            {productData.name}
          </h1>

          <div className='flex items-center gap-1 mt-4'>
            <img src={assets.star_icon} alt="" className="w-4" />
            <img src={assets.star_icon} alt="" className="w-4" />
            <img src={assets.star_icon} alt="" className="w-4" />
            <img src={assets.star_icon} alt="" className="w-4" />
            <img src={assets.star_dull_icon} alt="" className="w-4" />
            <p className='pl-2 text-sm text-gray-500'>(122 Reviews)</p>
          </div>

          <p className='mt-6 text-3xl font-semibold text-gray-900'>
            {currency}{productData.price}
          </p>

          <p className='mt-5 text-gray-500 text-sm leading-7 md:w-4/5'>
            {productData.description}
          </p>

          <div className='flex flex-col gap-4 my-8'>

            <p className='font-medium text-gray-800'>Select Size</p>

            <div className='flex gap-3 flex-wrap'>

              {productData.sizes.map((item, index) => (

                <button
                  onClick={() => setSize(item)}
                  className={`border py-3 px-5 text-sm rounded-md transition-all duration-200 ${item === size ? 'border-black bg-black text-white' : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-500'}`}
                  key={index}
                >
                  {item}
                </button>

              ))}

            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className='bg-black text-white px-10 py-4 text-sm font-medium tracking-wider rounded-md hover:bg-gray-800 transition-all duration-300 active:scale-95 shadow-sm'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5 border-gray-200' />

          <div className='text-sm text-gray-500 mt-6 flex flex-col gap-3'>
            <p className='flex items-center gap-2'>✓ 100% Original Product</p>
            <p className='flex items-center gap-2'>✓ Cash on delivery is available on this product.</p>
            <p className='flex items-center gap-2'>✓ Easy return and exchange within 7 days.</p>
          </div>

        </div>
      </div>

      {/* Description & Review */}
      <div className='mt-20'>

        <div className='flex border-b border-gray-200'>
          <b className='border border-b-0 px-6 py-4 text-sm font-semibold text-gray-800'>
            Description
          </b>

          <p className='border-b-0 px-6 py-4 text-sm text-gray-500 cursor-pointer hover:text-black transition-colors'>
            Reviews (122)
          </p>
        </div>

        <div className='flex flex-col gap-4 border border-t-0 px-6 py-7 text-sm text-gray-500 leading-7 rounded-b-lg'>

          <p>
            An E-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence.
          </p>

          <p>
            E-commerce websites typically display products or services along with detailed descriptions, images, prices and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.
          </p>

        </div>

      </div>

      {/* Related products */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subcategory}
      />

    </div>

  ) : (
    <div className='opacity-0'></div>
  );
};

export default Product;
