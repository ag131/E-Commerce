import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-ull md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>We believe that fashion is more than just clothing; it's a way to express your personality and confidence. Our goal is to bring you stylish, comfortable, and high-quality clothing that matches your lifestyle. We offer a wide range of fashionable outfits for every occasion at affordable prices.</p>
        <p>We are committed to making your shopping experience simple, enjoyable, and satisfying. From everyday essentials to the latest fashion trends, ARCHANA brings you collections that combine style, comfort, and quality. Your satisfaction is our priority, and we strive to make every purchase special. Thank you for choosing ARCHANA!</p>
         <b className='text-gray-800'>Our Mission</b>
         <p>Our mission at ARCHANA is to make fashion accessible to everyone by offering trendy, comfortable, and high-quality clothing at affordable prices. We aim to inspire confidence, celebrate individuality, and provide a seamless shopping experience where every customer feels valued, stylish, and satisfied with every purchase.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:ps-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At ARCHANA, quality is our top priority. We carefully select every product to ensure it meets our quality standards. From fabric selection to final delivery, we focus on providing durable, comfortable, and well-designed clothing so you can enjoy the best fashion experience with confidence</p>
        </div>

        <div className='border px-10 md:ps-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>At ARCHANA, we make shopping simple, quick, and hassle-free. Explore your favourite clothing collections anytime, anywhere, with an easy-to-use website. From browsing products to placing orders, we ensure a smooth and convenient shopping experience, saving you time and effort while bringing fashion right to your doorstep.</p>
        </div>

        <div className='border px-10 md:ps-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>At ARCHANA, customer satisfaction is our priority. We are dedicated to providing friendly, reliable, and helpful support throughout your shopping journey. Whether you have questions about products, orders, or deliveries, we strive to assist you promptly and ensure every shopping experience is smooth, comfortable, and enjoyable.</p>
        </div>
      </div>
      <NewsletterBox/>


    </div>
  )
}

export default About