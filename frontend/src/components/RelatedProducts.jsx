
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from '../components/ProductItem'
import Title from '../components/Title'

const RelatedProducts = ({ category, subCategory }) => {

  const { products } = useContext(ShopContext)
  const [related, setRelated] = useState([])

  useEffect(() => {

    if (products && products.length > 0) {

      let productsCopy = products.slice()

      // Filter products by category
      productsCopy = productsCopy.filter(
        (item) => item.category === category
      )

      // Filter products by subcategory
      productsCopy = productsCopy.filter(
        (item) => item.subcategory === subCategory
      )

      // Remove the currently selected product
      // Keep only 5 related products
      setRelated(productsCopy.slice(0, 5))

      console.log("Related Products:", productsCopy)

    }

  }, [products, category, subCategory])

  return (
    <div className='my-24'>

      <div className='text-center text-3xl py-2'>
        <Title text1={'RELATED'} text2={'PRODUCTS'} />
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

        {related.map((item) => (

          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
          />

        ))}

      </div>

    </div>
  )
}

export default RelatedProducts
