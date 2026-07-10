import React from "react";
import hero from "../assets/hero.png"
import { BsChat } from 'react-icons/bs';
import gradient from '../assets/gradient.png'
import { useState } from "react";
import SuccessModel from "../components/SuccessModel";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
} from "react-icons/fi";
import {
  FiSend,
  FiHelpCircle,
  FiBriefcase,
  FiMessageCircle,

} from "react-icons/fi";

const Contact = () => {
  const [openSuccess, setOpenSuccess] = useState(false);
  const faqs = [
  {
    question: "How do I get started with PoderMonie?",
    answer:
      "Download our mobile app, complete the KYC process with your BVN and NIN, fund your wallet, and start investing or saving.",
  },
  {
    question: "How do I get started with PoderMonie?",
    answer:
      "Download our mobile app, complete the KYC process with your BVN and NIN, fund your wallet, and start investing or saving.",
  },
  {
    question: "How secure are my funds?",
    answer:
      "Your funds are secured with bank-grade encryption, regulatory compliance, and are backed by government securities for fixed-income investments.",
  },
  {
    question: "How secure are my funds?",
    answer:
      "Your funds are secured with bank-grade encryption, regulatory compliance, and are backed by government securities for fixed-income investments.",
  },
  {
    question: "Can I withdraw my money anytime?",
    answer:
      "Wallet funds can be withdrawn anytime. Fixed-income investments and fixed savings have specific maturity dates and early withdrawal penalties may apply.",
  },
  {
    question: "Can I withdraw my money anytime?",
    answer:
      "Wallet funds can be withdrawn anytime. Fixed-income investments and fixed savings have specific maturity dates and early withdrawal penalties may apply.",
  },
];

  return (
    <>
   <div
  className="w-full flex flex-col items-center justify-center text-center gap-5 bg-cover bg-center px-4 sm:px-6 py-12"
  style={{ backgroundImage: `url(${hero})` }}
>
  {/* Icon */}
  <BsChat className="text-blue-700 text-4xl md:text-5xl " />

  {/* Heading */}
  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-black">
    Get in <span className="text-blue-600">Touch</span>
  </h1>

  {/* Description */}
  <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed px-2">
    Have questions about our products or need support? We're here to help you
    on your financial journey. Reach out to us anytime.
  </p>
</div>
 <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Card 1 */}
        <div
          className="rounded-xl shadow-xl bg-cover bg-center px-6 py-8 text-center text-white"
          style={{ backgroundImage: `url(${gradient})` }}
        >
          <div className="w-14 h-14 mx-auto rounded-lg bg-white/20 flex justify-center items-center">
            <FiMail className="text-2xl text-white" />
          </div>

          <h3 className="mt-6 font-semibold text-xl">
            Email Us
          </h3>

          <p className="mt-5 text-lg font-semibold leading-7">
             hello@podermonie.com
           
            <br />
            </p>
            <p
            className="text-base"> Send us an email and we'll
            respond within 24 hours.
           
          </p>

         <button className="mt-8 bg-white text-blue-600 w-full rounded-lg py-2 font-medium hover:bg-gray-100 duration-300">
            Contact Us
          </button>
        </div>

        {/* Card 2 */}
        <div
          className="rounded-xl shadow-xl bg-cover bg-center px-6 py-8 text-center text-white"
          style={{ backgroundImage: `url(${gradient})` }}
        >
          <div className="w-14 h-14 mx-auto rounded-lg bg-white/20 flex justify-center items-center">
            <FiPhone className="text-2xl text-white" />
          </div>

          <h3 className="mt-6 font-semibold text-xl">
            Call Us
          </h3>

          <p className="mt-5 text-lg font-semibold leading-7">
            +234 901 234 5678
            <br /> 

            </p>
            <p
             className="text-base leading-7 ">  Speak directly with our
            customer support team.
          
          </p>

          <button className="mt-8 bg-white text-blue-600 w-full rounded-lg py-2 font-medium hover:bg-gray-100 duration-300">
            Contact Us
          </button>
        </div>

        {/* Card 3 */}
        <div
          className="rounded-xl shadow-xl bg-cover bg-center px-6 py-8 text-center text-white"
          style={{ backgroundImage: `url(${gradient})` }}
        >
          <div className="w-14 h-14 mx-auto rounded-lg bg-white/20 flex justify-center items-center">
            <FiMapPin className="text-2xl text-white" />
          </div>

          <h3 className="mt-6 font-semibold text-xl">
            Visit Us
          </h3>

          <p className="mt-5 text-lg font-semibold leading-7">
            Our head office is <br />
            located in the heart of <br />
            Lagos.
          </p>

          <button className="mt-8 bg-white text-blue-600 w-full rounded-lg py-2 font-medium hover:bg-gray-100 duration-300">
            Visit Us
          </button>
        </div>

        {/* Card 4 */}
        <div
          className="rounded-xl shadow-xl bg-cover bg-center px-6 py-8 text-center text-white"
          style={{ backgroundImage: `url(${gradient})` }}
        >
          <div className="w-14 h-14 mx-auto rounded-lg bg-white/20 flex justify-center items-center">
            <FiClock className="text-2xl text-white" />
          </div>

          <h3 className="mt-6 font-semibold text-xl">
            Business Hours
          </h3>

          <p className="mt-5 text-lg  leading-7 font-semibold" >
            Mon-Fri: 9AM-6PM WAT
            <br />
            <br />
            We're here to help during
            business hours.
          </p>

         
        </div>

      </div>
    </section>
<section className="bg-[#F8FAFC] py-12 md:py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

    {/* LEFT SIDE */}
    <div className="border border-blue-500 rounded-2xl bg-white p-6 sm:p-8">

      <h2 className="text-2xl sm:text-3xl font-bold">
        Send Us A Message
      </h2>

      <p className="text-gray-500 text-sm sm:text-base mt-2 mb-6">
        Fill out the form below and we'll get back to you as soon as possible.
      </p>

      <form className="space-y-5">

        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="text-sm font-medium">
              Full Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Enter your Full Name"
              className="w-full h-12 mt-2 bg-gray-100 rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              placeholder="Enter your Email Address"
              className="w-full h-12 mt-2 bg-gray-100 rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        {/* Phone & Inquiry */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="text-sm font-medium">
              Phone Number <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Enter your Phone Number"
              className="w-full h-12 mt-2 bg-gray-100 rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Inquiry Type <span className="text-red-500">*</span>
            </label>

            <select className="w-full h-12 mt-2 bg-gray-100 rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Select Inquiry Type</option>
              <option>General Inquiry</option>
              <option>Technical Partnership</option>
              <option>Feedback</option>
            </select>
          </div>

        </div>

        {/* Subject */}
        <div>
          <label className="text-sm font-medium">
            Subject <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            placeholder="Brief description of your inquiry"
            className="w-full h-12 mt-2 bg-gray-100 rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Message */}
        <div>
          <label className="text-sm font-medium">
            Message <span className="text-red-500">*</span>
          </label>

          <textarea
            rows="6"
            placeholder="Please provide details of your inquiry"
            className="w-full mt-2 bg-gray-100 rounded-lg p-4 resize-none outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={() => setOpenSuccess(true)}
          className="w-full h-12 rounded-lg bg-blue-700 hover:bg-blue-800 text-white flex justify-center items-center gap-2 transition"
        >
          <FiSend />
          Send Message
        </button>

      </form>

    </div>

    {/* RIGHT SIDE */}
    <div className="flex flex-col gap-8">

      {/* Department Contacts */}
      <div className="border border-blue-500 rounded-2xl bg-white p-8 sm:p-10">

        <h2 className="text-xl sm:text-3xl font-bold mb-8">
          Direct Department Contacts
        </h2>

        <div className="space-y-12">

          {/* Customer Support */}
          <div className="flex items-start gap-4">

            <div className="w-14 h-14 rounded-xl bg-blue-600 flex justify-center items-center text-white text-2xl ">
              <FiHelpCircle />
            </div>

            <div>
              <h3 className="font-semibold">
                Customer Support
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                General inquiries, account issues, and product questions
              </p>

              <a href="#" className="text-blue-600 text-sm hover:underline">
                support@podermonie.com
              </a>
            </div>

          </div>

          {/* Business */}
          <div className="flex items-start gap-4">

            <div className="w-14 h-14 rounded-xl bg-blue-600 flex justify-center items-center text-white text-2xl ">
              <FiBriefcase />
            </div>

            <div>
              <h3 className="font-semibold">
                Business Development
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Partnership opportunities and corporate accounts
              </p>

              <a href="#" className="text-blue-600 text-sm hover:underline">
                business@podermonie.com
              </a>
            </div>

          </div>

          {/* Media */}
          <div className="flex items-start gap-4">

            <div className="w-14 h-14 rounded-xl bg-blue-600 flex justify-center items-center text-white text-2xl ">
              <FiMessageCircle />
            </div>

            <div>
              <h3 className="font-semibold">
                Media & Press
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Press inquiries and media requests
              </p>

              <a href="#" className="text-blue-600 text-sm hover:underline">
                press@podermonie.com
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Quick Response */}
      <div className="border border-blue-500 rounded-2xl bg-white p-6 sm:p-8 flex flex-col items-center text-center">

        <div className="text-blue-600 text-4xl mb-4">
          <FiClock />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold">
          Quick Response Time
        </h2>

        <p className="text-gray-500 mt-4 leading-7 max-w-md">
          We typically respond to all inquiries within 24 hours during business
          days. For urgent matters, please call our support line.
        </p>

      </div>

    </div>

  </div>
</section>
 <section className="bg-[#ffffff] py-20 px-6">
      <div className="max-w-7xl mx-auto ">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#111827]">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-500 mt-3">
            Quick answers to common questions about PoderMonie
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid lg:grid-cols-2 gap-x-12 gap-y-8">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="flex items-center gap-5"
            >
              {/* Icon */}
              <div className="relative w-8 flex justify-center ">

                  <div
                className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-6 border-[#264DAF] z-10 
                }`}
              ></div>              </div>

              {/* Card */}
              <div className="flex-1 border border-[#3B82F6] rounded-xl bg-white p-6">

                <h3 className="text-[#0B5ED7] text-xl font-semibold">
                  {faq.question}
                </h3>

                <p className="text-gray-700 text-base leading-6 mt-3">
                  {faq.answer}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
    <SuccessModel
  isOpen={openSuccess}
  onClose={() => setOpenSuccess(false)}
/>
    </>
  )
};

export default Contact;