
function Donate(){
    return(
      <main>
         <section className="hero ">
        <div className="">
            <span className='bg-gray-100 textblack-700 px-4 py-2 rounded-md uppercase text-sm font-semibold'>Get impact</span>
            <h1 className="text-3xl md:text-5xl text-center
             font-bold">Together, We're Making a Difference</h1>
            <p className="text-gray-600 text-center mt-2">Your donation helps us provide hope and support for those in need.</p>
        </div>
       </section>

       <section>
            <form className="">
                <h2>Choose amount</h2>

                <div className="flex justify-between mb-4">
                    <button className="bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold" >
                        One-Time
                    </button>
                    <button className="text-gray-600 hovevr:text-green-600 px-4 py-2 rounded-full font-semibold" >
                        Monthly
                    </button>
                </div>

                <div>
                    <button className="border rounded-full px-4 py-2 font-semibold
                    ">$10</button>
                    <button className="border rounded-full px-4 py-2 font-semibold
                    ">$20</button>
                    <button className="border rounded-full px-4 py-2 font-semibold
                    ">$30</button>
                    <button className="border rounded-full px-4 py-2 font-semibold
                    ">$50</button>
                    <button className="border rounded-full px-4 py-2 font-semibold
                    ">$100</button>
                </div>

                <div>
                    <input type="number" placeholder="Other amount" className="w-full border rounded-lg p--3 mb-4" />

                    <label className="flex items-center mb-4">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm">Donate anonymously</span>
                    </label>

                    <input type="text" placeholder="Your Name" className="w-full border rounded-lg p-3 mb-4" />

                    <label className="flex items-center mb-4">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-600">I agree to the terms </span>
                    </label>
                </div>

                <button className="w-full bg-green-600 text-white rounded-full py-3 font-bold hover:bg-green-700" >
                    Donate
                </button>
            </form>
       </section>
      </main>

      
    )
}

export default Donate;