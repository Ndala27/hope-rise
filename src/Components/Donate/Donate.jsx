import { Link } from "react-router-dom";
import Header from "../Header/header.jsx";

function Donate(){
    return(
      <main className="min-h-screen bg-[#faf7f2] flex flex-col items-center px-4 md:px-0">
        <Header  />

         <section className="hero max-w-2xl text-center mt-12 mb-8 ">
            <span className='bg-[#f1eee9] text-gray-700 px-4 py-2 rounded-md uppercase text-xs font-semibold tracking-wide'>Our impact</span>
            <h1 className="text-3xl md:text-5xl text-center
             font-bold">Together, We're Making a Difference</h1>
            <p className="text-gray-600 text-center mt-2">Your donation helps us provide hope and support for those in need.</p>
       
       </section>

       <section className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 md:p-8">
            <form className="">
                <h2 className="text-gray-900 text-lg font-semibold mb-4 text-center">Choose amount</h2>

                <div className="flex justify-between gap-3 mb-6">
                    <button className="bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold" >
                        One-Time
                    </button>
                    <button className="text-gray-600 hovevr:text-green-600 px-4 py-2 rounded-full font-semibold" >
                        Monthly
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                    {["$10", "$20", "$30", "$50", "$100", "$250"].map((amount) => (
                    <button
                        key={amount}
                        className="border border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600 rounded-full py-2 font-medium transition"
                        >
                        {amount}
                    </button>
                    ))}
                </div>

                 <input
                    type="number"
                    placeholder="Other amount"
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:border-green-600"
                />


                <div>
                     <label className="flex items-center mb-4">
                    <input type="checkbox" className="mr-2 accent-green-600" />
                    <span className="text-sm text-gray-700">Donate anonymously</span>
                    </label>

                    
                    <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:border-green-600"/>

                    
                    <label className="flex items-center mb-6">
                    <input type="checkbox" className="mr-2 accent-green-600" />
                    <span className="text-sm text-gray-600">
                        I agree to the terms and conditions
                    </span>
                    </label>
                </div>

                <button className="w-full bg-green-600 text-white rounded-full py-3 font-bold hover:bg-green-700" >
                    Donate
                </button>
            </form>

            <div className="text-center mt-6">
                <Link to="/"className="text-sm text-gray-500 hover:text-green-600 transition">
                    Back to Home
                </Link>
            </div>
       </section>
      </main>

      
    )
}

export default Donate;