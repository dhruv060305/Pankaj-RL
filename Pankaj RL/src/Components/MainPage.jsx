import React from "react";
import { Link } from "react-router-dom";

const MainPage = () => {
 

  return (
    <main className="min-h-screen bg-blue-600 flex items-center justify-center px-4 py-8 sm:py-12 md:py-16">
      <div className="container max-w-[280px] xs:max-w-[360px] sm:max-w-[560px] md:max-w-2xl lg:max-w-4xl mx-auto text-center text-white">
        <h1 
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 md:mb-8 leading-tight" 
          style={{fontFamily: "BBH Sans Bartle"}}
        >
          <span className="block">Welcome to</span>
          <span className="block">Pankaj Road Lines</span>
        </h1>
        
        <div className="mx-auto space-y-3 sm:space-y-4">
          <p className="text-base sm:text-lg text-gray-300">
            Your trusted partner in logistics and transportation
          </p>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto">
            Providing efficient and reliable road transportation services across India
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center px-0 sm:px-4">
            <Link to='/login'
              
              className="w-full sm:w-auto px-8 sm:px-12 py-2.5 sm:py-3 bg-cyan-400 text-white rounded-full font-semibold hover:bg-cyan-500 transition-colors text-sm sm:text-base"
            >
              Register / Login
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-gray-400 mt-3 sm:mt-4">
            By registering, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </main>
  );
};

export default MainPage;
