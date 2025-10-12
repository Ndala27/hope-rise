import './header.css'
import { IoCallOutline } from "react-icons/io5";
import { TbMenu3, TbX } from "react-icons/tb";
import { HiUserGroup } from "react-icons/hi2";
import { useState } from 'react';


function Header(){
    const [menuOpen, setMenuOpen] = useState(false);

    return(
          <header className='w-full bg-transparent flex justify-between items-center px-6 py-4 md:px-12'>

               <div className="logo flex items-center space-x-2 font-bold text-lg md:text-xl">
                        <HiUserGroup  size={30} className='text-green-700' /> 
                    <span className='tracking-wide'>HOPE RISE</span>
               </div>

                {/* Menu Desktop */}
                <nav className='hidden md:flex  justify-center items-center flex-wrap mr-2 space-x-16 font-medium'>
                    <a href="#" className='hover:text-shadow-green-700 transition ml-10'>
                        Who we are
                    </a>
                    <a href="#" className='hover:text-shadow-green-700 transition'>
                        What we do
                    </a>
                    <a href="#" className='hover:text-shadow-green-700 transition'>
                        News & Events
                    </a>
                    <a href="#" className='hover:text-shadow-green-700 transition'>
                        Get involved
                    </a>
                </nav>

                <div className='hidden md:flex items-center space-x-3'>
                    <button type="button" className='border broder-gray-300  p-2 rounded-full ' >
                        <IoCallOutline size={22} />
                    </button>
                    <button type="button" className='bg-green-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700 transition' >
                        Donate
                    </button>
                </div>

                <div className='flex justify-between items-center '>

                    <button onClick={() => setMenuOpen(!menuOpen)} className='md:hidden border-gray-600 p-2 rounded-full'>
                        {menuOpen ? <TbX size={24} /> : <TbMenu3 size={24} /> }
                    </button>

                {/* Menu mobile */}
                {menuOpen && (
                    <div className='absolute top-16 left-0 w-full bg-white shadow-lg border-t md:hidden z-50'>
                        <ul className='flex flex-col items-center py-6 space-y-4 font-medium'>
                            <li>
                                <a href="#" className='hover:text-green-700'>Who we are</a>
                            </li>
                             <li>
                                <a href="#" className='hover:text-green-700'>What we do</a>
                            </li>
                             <li>
                                <a href="#" className='hover:text-green-700'>Nws & Events</a>
                            </li>
                             <li>
                                <a href="#" className='hover:text-green-700'>Get involved</a>
                            </li>
                            <li className='flex space-x-4 pt-4'>
                                <button type="button" className='border-gray-300 p-2 rounded-full'>
                                    <IoCallOutline size={22} />
                                </button>
                                <button type="button" className='bg-green-600 text-white
                                 px-5 py-2 rounded-full font-semibold'>Donate</button>
                            </li>
                        </ul>
                    </div>
                )}
                </div>

            </header>
    )
}

export default Header;