import './App.css';
import Header from './Components/Header/header';
import { Link } from 'react-router-dom';
import { BsArrowUpRight } from "react-icons/bs";
import { FiUser } from 'react-icons/fi';
import { FiHelpCircle } from 'react-icons/fi';
import { FiHeart } from 'react-icons/fi';

import Image from './assets/img-1.jpg'
import brand from './assets/react.svg'

function App() {
 

  return (
    <>

        <div className="max-w-screen-2xl mx-auto w-full bg-gradient-to-b from-[#F4F0E8] to-[#EAE5DD] text-gray-900  ">
           <Header />

        <section className='hero flex flex-col justify-center items-center text-center my-16 px-4' >

          <div className="hero-content font-bold flex flex-col items-center">

           <div className="text-hero flex flex-col md:flex-row justify-center items-center font-bold">
             <h1 className='text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold'>Hope </h1>

             <img src={Image} alt="hero-img" className="w-80 h-50 sm:w-80 sm:h-40 md:w-120 md:h-48 rounded-full mx-3 my-4 md:my-0 object-cover"  /> 

             <h1 className='text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold'> Rise</h1>
           </div>
              
              <h1 className='text-6xl sm:text-7xl md:text-8xl font-bold '>is Support</h1>
          </div>

          <div className="btns flex flex-row justify-center items-center mt-10 gap-3 ">

            <Link to="./donate">
              <button className ="donate bg-green-600 px-6 py-3 rounded-full text-white font-semibold hover:bg-green-700 transition">Donate</button>
            </Link>
            <div className='flex items-center space-x-2 cursor-pointer'> 

              <span className='setUp font-semibold'>
              I NEED HELP 
            </span>

            <span className='rounded-full ml-2.5 border p-3 '>
               <BsArrowUpRight size={10} />
            </span>

            </div>

          </div>
        </section>

        <section className="brand-footer w-full py-10 border-t border-gray-200">
          <div className="brands flex flex-wrap justify-around items-center gap-6 md:gap-12 ">

            {[...Array(5)].map((_, i) => (
              <img key ={i} src={brand} alt="Brands Help"  className='w-16 md:w-24'/>
            ))}

          </div>
        </section>

        <section className="about px-4 md:px-16 py-20">

          <div className="about-content text-center font-bold mb-12">
              <span className='bg-green-100 text-green-700 px-4 py-2 rounded-md uppercase text-sm font-semibold'>What we do</span>

              <h1 className='text-3xl sm:text-4xl md:text-5xl  lg:text-6xl mb-6'> Providing Hope and Help</h1>
              <h1 className='text-3xl sm:text-4xl md:text-5xl  lg:text-6xl mb-6'> During Challengizng  Times</h1>

              <div className="btns flex justify-center items-center mt-8 gap-3 cursor-pointer ">
                <span className='font-semibold'>
                  LEARN HERE
                </span>
                <span className='rounded-full border p-3 '>
                  <BsArrowUpRight size={12} />
                </span>
              </div>

          </div>


          <div className="about-cards grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-8 max-w-6xl mx-auto">

            <div className="card border rounded-2xl p-10 bg-white shadow-md hover:shadow-lg transition">
                 <FiHeart size={30} className='border rounded-xl p-1 mb-4 '  />
              <h2 className='text-2xl font-semibold mb-4'>Make a Donation</h2>
              <p className='text-gray-600'>lorem gjad ahhaudoiuiooga auihahida auihudahoia adsiuhuadsoids</p>
            </div>

            <div className="card  border rounded-2xl p-10 bg-white shadow-md hover:shadow-lg transition">
                 <FiHelpCircle size={30} className='border rounded-xl p-1 mb-4'  />
              
              <h2 className='text-2xl font-semibold mb-4'>Get Support</h2>
              <p className='text-gray-600'>lorem gjad ahhaudoiuiooga auihahida auihudahoia adsiuhuadsoids</p>
              
            </div>

            <div className="card  border rounded-2xl p-10 bg-white shadow-md hover:shadow-lg transition" >
                <FiUser size={30} className='border rounded-xl p-1 mb-4' />
              <h2 className='text-2xl font-semibold mb-4'>Became a Volunteer</h2>
              <p className='text-gray-600'>lorem gjad ahhaudoiuiooga auihahida auihudahoia adsiuhuadsoids</p>

            </div>

          </div>
        </section>
      </div>
    </>
  )
}

export default App
