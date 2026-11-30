
import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {

    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const [visible, setVisible] = useState(false);
    const location = useLocation();

    useEffect(()=>{
     if(location.pathname.includes('collection') ){
       setVisible(true);
     }
     else{
        setVisible(false)
     }
    },[location])

    return showSearch && visible ? (
        <div className='flex items-center justify-center border-t border-b border-gray-100 py-6'>

            <div className='inline-flex items-center border border-gray-200 px-5 py-3 rounded-full w-3/4 sm:w-1/2 bg-transparent shadow-sm hover:shadow-md focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-50 transition-all duration-300'>

                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='flex-1 outline-none bg-transparent text-sm text-gray-700 placeholder:text-gray-400'
                    type="text"
                    placeholder='Search for products...'
                />

                <img
                    className='w-5 opacity-60 hover:opacity-100 transition-opacity cursor-pointer'
                    src={assets.search_icon}
                    alt="Search"
                />

            </div>

            <img
                onClick={() => setShowSearch(false)}
                className='w-4 ml-3 cursor-pointer opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-200'
                src={assets.cross_icon}
                alt="Close"
            />

        </div>
    ) : null
}

export default SearchBar
