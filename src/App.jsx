import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section
        id="home"
        className="flex flex-col justify-center items-center text-center px-6 md:px-20 min-h-screen"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight mt-20">
          Experience the<br />
          <span className="bg-gradient-to-r from-pink-500 to-blue-400 text-transparent bg-clip-text">
            Future, Today.
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-x max-w-2xl mb-10">
          Nova is the ultimate platform for building next-generation applications.<br />
          Blazing fast, infinitely scalable, and relentlessly secure.
        </p>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition">
          View Pricing
        </button>
      </section>

      <section
        id="why-nova"
        className="py-24 px-6 md:px-20 bg-gradient-to-br from-[#1a093d]/80 via-[#2b0e5a]/70 to-[#023e58]/80"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Why Choose Nova?
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We've engineered our platform from the ground up to deliver excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#1e1b4b]/60 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition">
            <div className="bg-purple-800/40 inline-flex items-center justify-center p-4 rounded-full mb-6">
              <span className="text-3xl"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
              </svg>
              </span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">Blazing Fast Speed</h3>
            <p className="text-gray-300">
              Experience unparalleled performance and instant load times with our
              next-gen infrastructure.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1e1b4b]/60 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition">
            <div className="bg-purple-800/40 inline-flex items-center justify-center p-4 rounded-full mb-6">
              <span className="text-3xl"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
              </svg>
              </span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">Ironclad Security</h3>
            <p className="text-gray-300">
              Your data is protected with military-grade encryption and proactive
              threat monitoring.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1e1b4b]/60 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition">
            <div className="bg-purple-800/40 inline-flex items-center justify-center p-4 rounded-full mb-6">
              <span className="text-3xl"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 0 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25" />
              </svg>
              </span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">Global Scalability</h3>
            <p className="text-gray-300">
              Expand your reach effortlessly with a platform designed for worldwide
              performance and reliability.
            </p>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="py-24 px-6 md:px-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Flexible Pricing for Everyone
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Choose the plan that's right for your needs. Simple, transparent, and powerful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#1e1b4b]/60 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500">
            <h3 className="text-2xl font-semibold mb-2">Starter</h3>
            <p className="text-5xl font-extrabold mb-2">$49<span className="text-lg font-medium">/mo</span></p>
            <p className="text-gray-300 mb-6">For individuals and small teams getting started.</p>
            <ul className="text-gray-300 space-y-3 mb-8 text-left max-w-xs mx-auto">
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>10 Projects</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>Basic Analytics</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>24/7 Support</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>10GB Storage</span>
              </li>
            </ul>
            <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition">
              Choose Plan
            </button>
          </div>

          <div className="bg-[#292267]/80 rounded-2xl p-8 text-center shadow-2xl border-2 border-purple-500 relative transform md:-translate-y-4 transition-all duration-500 hover:-translate-y-2">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-sm font-bold px-4 py-1 rounded-full">
              Most Popular
            </span>
            <h3 className="text-2xl font-semibold mb-2">Pro</h3>
            <p className="text-5xl font-extrabold mb-2">$99<span className="text-lg font-medium">/mo</span></p>
            <p className="text-gray-300 mb-6">For growing businesses that need more power.</p>
            <ul className="text-gray-300 space-y-3 mb-8 text-left max-w-xs mx-auto">
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>Unlimited Projects</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>Advanced Analytics</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>Priority Support</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>100GB Storage</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>

                <span>Team Collaboration</span>
              </li>
            </ul>
            <button className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-semibold transition">
              Choose Plan
            </button>
          </div>

          <div className="bg-[#1e1b4b]/60 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500">
            <h3 className="text-2xl font-semibold mb-2">Enterprise</h3>
            <p className="text-3xl font-extrabold mb-2">$Custom<span className="text-lg font-medium">/mo</span></p>
            <p className="text-gray-300 mb-6">For large organizations with custom needs.</p>
            <ul className="text-gray-300 space-y-3 mb-8 text-left max-w-xs mx-auto">
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
                <span>All Pro Features</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
                <span>Dedicated Account Manager</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
                <span>Custom Integrations</span>
              </li>
              <li className='flex items-start gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
                <span>SLA & Uptime Guarantee</span>
              </li>
            </ul>
            <button className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition">
              Choose Plan
            </button>
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="py-24 px-6 md:px-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Loved by Teams Worldwide
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our users have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-[#1e1b4b]/70 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition">
            <p className="italic text-gray-300 mb-6">
              "Nova has completely transformed our workflow. The speed and
              reliability are second to none. It's an essential tool for any
              modern team."
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Alex Johnson"
                className="w-12 h-12 rounded-full border-2 border-purple-500"
              />
              <div>
                <h4 className="font-semibold">Alex Johnson</h4>
                <p className="text-sm text-gray-400">CEO, Tech Innovators</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-[#1e1b4b]/70 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition">
            <p className="italic text-gray-300 mb-6">
              "The user interface is incredibly intuitive and beautiful. Our team
              was able to get up and running in minutes, not days."
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/women/45.jpg"
                alt="Samantha Lee"
                className="w-12 h-12 rounded-full border-2 border-purple-500"
              />
              <div>
                <h4 className="font-semibold">Samantha Lee</h4>
                <p className="text-sm text-gray-400">
                  Head of Design, Creative Co.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-[#1e1b4b]/70 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition">
            <p className="italic text-gray-300 mb-6">
              "I'm constantly impressed by the level of security and the proactive
              support. We trust Nova with our most sensitive data."
            </p>
            <div className="flex items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/56.jpg"
                alt="Michael Chen"
                className="w-12 h-12 rounded-full border-2 border-purple-500"
              />
              <div>
                <h4 className="font-semibold">Michael Chen</h4>
                <p className="text-sm text-gray-400">
                  CTO, Secure Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="cta"
        className="relative py-24 px-6 md:px-20 flex justify-center"
      >
        <div className="relative w-full max-w-5xl text-center bg-[#0d1025] rounded-3xl p-16 shadow-2xl overflow-hidden">
          {/* Border gradient outline */}
          <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400">
            <div className="h-full w-full bg-[#0d1025] rounded-3xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Ready to Build the Future?
            </h2>
            <p className="text-gray-300 text-lg mb-10">
              Have questions or need a custom solution? Our team is ready to help you succeed.
            </p>
            <button className="bg-white text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
