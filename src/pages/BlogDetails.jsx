import React from "react";
import hero from "../assets/hero.png"
import { FaSearch } from "react-icons/fa";
import {
  FaArrowLeft,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaShareAlt,
  FaUserCircle,
} from "react-icons/fa";
import { FiCalendar, FiClock } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import Rectangle315 from "../assets/Rectangle315.png"
import Rectangle317 from "../assets/Rectangle317.png"
import Rectangle319 from "../assets/Rectangle319.png"
import Rectangle321 from "../assets/Rectangle321.png"
import Rectangle312 from "../assets/Rectangle312.png"
import image from "../assets/image.png"
import { BsBook } from 'react-icons/bs';

// 1. Wahi Articles Array jo humne BlogPage me use kiya tha (Aap is pure array ko kisi data.js file me bhi rakh sakte hain)
const articles = [
  {
    id: 1,
    image: image,
    category: "Investment Guide",
    categoryColor: "bg-blue-100 text-blue-700",
    date: "1/30/2025",
    readTime: "5 min read",
    title: "Getting Started with Fixed-Income Investments in Nigeria",
    description: "Learn the basics of Treasury Bills, Bonds, and how to start your investment journey with as little as ₦10,000..",
    author: "Adebayo Ogundimu",
    authorBio: "CEO of PoderMonie with 15+ years of experience in fintech and investment banking. Former VP at Paystack.",
    // Har article ka full content sections me divide kiya hai
    sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
  
    {
    id: 2,
       image: Rectangle312,
       category: "Personal Finance",
       categoryColor: "bg-green-100 text-green-700",
       date: "1/30/2025",
       readTime: "6 min read",
       title: "Smart Saving Strategies for Young Professionals",
       description:
         "Practical tips for millennials and Gen-Z Nigerians to start building wealth from their first paycheck..",
       author: "Kemi Adeleke",
    authorBio: "CCO of PoderMonie with 10+ years in regulatory affairs. Former CBN examiner ensuring full regulatory compliance.",
    // Har article ka full content sections me divide kiya hai
         sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
    {
     id: 3,
        image: Rectangle315,
        category: "Personal Finance",
        categoryColor: "bg-green-100 text-green-600",
       date: "1/30/2025",
        readTime: "7 min read",
        title: "Building an Emergency Fund: Your Financial Safety Net",
        description:
          "Discover why every Nigerian needs an emergency fund and how to build one that can weather any storm.",
        author: "Ngozi Amaechi",
    authorBio: "CTO of PoderMonie with 12+ years in software engineering. Former Google engineer specializing in fintech platforms.",
    // Har article ka full content sections me divide kiya hai
    sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
    {
        id: 4,
        image: Rectangle317,
        category: "Education",
        categoryColor: "bg-indigo-100 text-indigo-600",
        date: "1/30/2025",
        readTime: "7 min read",
        title: "Understanding Interest Rates: Simple vs Compound Interest",
        description:
          "Master the mathematics of money and understand how different interest calculations affect your returns.",
        author: "Tunde Bakare",
    authorBio: "CFO of PoderMonie with 18+ years in investment banking. Former MD at ARM Investment, specialist in fixed-income securities..",
    // Har article ka full content sections me divide kiya hai
     sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
   {
       id: 5,
           image: Rectangle319,
           category: "Investment Guide",
           categoryColor: "bg-blue-100 text-blue-600",
            date: "1/30/2025",
           readTime: "7 min read",
           title: "How to Diversify Your Investment Portfolio",
           description:
             "Learn the importance of diversification and practical strategies to spread risk across different asset classes.",
           author: "Tunde Bakare",
    authorBio: "CFO of PoderMonie with 18+ years in investment banking. Former MD at ARM Investment, specialist in fixed-income securities..",
    // Har article ka full content sections me divide kiya hai
     sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
     {
      id: 6,
         image: Rectangle321,
         category: "Industry Insights",
         categoryColor: "bg-red-100 text-red-600",
            date: "1/30/2025",
         readTime: "7 min read",
         title: "The Future of Fintech in Nigeria: 2024 Trends",
         description:
           "Explore the latest developments in Nigerian fintech and what they mean for everyday consumers.",
         author: "Adebayo Ogundimu",
    authorBio: "CFO of PoderMonie with 18+ years in investment banking. Former MD at ARM Investment, specialist in fixed-income securities..",
    // Har article ka full content sections me divide kiya hai
     sections: [
      { heading: "Lorem Ipsum Dolor Sit", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      { heading: "Quid Est Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
      { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      },
       { heading: "Cur Eligere Lorem Ipsum?", type: "paragraph", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. " },
            { 
        heading: "Typi de Lorem Ipsum", 
        type: "list", 
        items: [
          { label: "Lorem Brevis (LB)", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          { label: "Lorem Longus (LL)", desc: "Lorem ipsum dolor sit amet, sed do eiusmod tempor." },
          { label: "Lorem Media (LM)", desc: "Short-term corporate debt instruments." },
           { label: "Lorem Custom (LC)", desc: "Long-term debt securities issued by corporations." }
        ] 
      }
      
    ]
  },
]

// 2. BlogDetails Component Function
const BlogDetails = () => {
  const { id } = useParams(); // URL se dynamic ID catch karega (e.g., /blog/3 me se 3 nikalega)

  // URL ki ID string hoti hai, isliye Number(id) kar ke array se match karwaya hai
  const article = articles.find((item) => item.id === Number(id));

  // Agar user galat ID URL me likhe to crash na ho
  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">Article Not Found!</h2>
      </div>
    );
  }

  return (
    <>
    <div
      className="w-full flex flex-col items-center justify-center text-center gap-5 bg-cover bg-center min-h-280px sm:min-h-320px md:min-h-360px px-4 sm:px-6 py-12"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <BsBook className="text-blue-700 text-4xl md:text-5xl" />
    
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-black">
        Financial Literacy <span className="text-blue-600">Blog</span>
      </h1>
    
      <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed">
        Stay informed with expert insights, practical tips, and the latest
        trends in personal finance and investment strategies for Nigerians.
      </p>
    </div>
    
    {/* Search Section */}
    <div className="w-full bg-white shadow-[0_10px_15px_-10px_rgba(0,0,0,0.25)] py-4">
      <div className="max-w-6xl mx-auto px-4">
    
        <div className="w-full sm:w-80 md:w-96">
          <div className="flex items-center bg-[#F0F0F5] rounded-lg px-4 py-3">
            <FaSearch className="text-[#464444] text-sm" />
    
            <input
              type="text"
              placeholder="Search articles..."
              className="ml-3 w-full bg-transparent outline-none text-sm text-gray-700 placeholder:text-[#464444]"
            />
          </div>
        </div>
    
      </div>
    
          </div>
  <div className="bg-white min-h-screen">
  {/* Header Section */}
  <section className="border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">

      {/* Back Button */}
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
      >
        <FaArrowLeft className="text-sm" />
        <span className="text-sm sm:text-base font-medium">
          Back to Blog
        </span>
      </Link>

      {/* Category + Date + Read Time */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-6 sm:mt-8">
        <span
          className={`${article.categoryColor} text-xs font-medium px-3 py-1 rounded-full`}
        >
          {article.category}
        </span>

        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <FiCalendar />
          <span>{article.date}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <FiClock />
          <span>{article.readTime}</span>
        </div>
      </div>

      {/* Title */}
      <h2 className="mt-6 sm:mt-8 text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight max-w-6xl">
        {article.title}
      </h2>

      {/* Description */}
      <p className="mt-5 text-base sm:text-lg lg:text-2xl text-gray-600 max-w-4xl leading-7 sm:leading-8">
        {article.description}
      </p>

      {/* Author + Share */}
      <div className="mt-10 sm:mt-12 flex flex-col lg:flex-row justify-between lg:items-center gap-8">

        {/* Author */}
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
            <FaUserCircle className="text-white text-2xl sm:text-3xl" />
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
              {article.author}
            </h3>

            <p className="text-gray-500 text-sm leading-6 max-w-lg">
              {article.authorBio || "No bio available."}
            </p>
          </div>
        </div>

        {/* Share Icons */}
        <div className="flex items-center flex-wrap gap-3 sm:gap-4">
          <span className="text-gray-500 text-sm">Share:</span>

          <a
            href="#"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <FaFacebookF className="text-blue-500" size={14} />
          </a>

          <a
            href="#"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <FaTwitter className="text-blue-500" size={14} />
          </a>

          <a
            href="#"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <FaLinkedinIn className="text-blue-500" size={14} />
          </a>

          <a
            href="#"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          >
            <FaShareAlt className="text-blue-500" size={14} />
          </a>
        </div>

      </div>

    </div>
  </section>

      {/* Hero Image */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-6">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[500px ] rounded-3xl object-cover"
          />
        </div>
      </section>

      {/* Dynamic Content Sections Rendering */}
     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
  {article.sections &&
    article.sections.map((section, index) => (
      <div key={index} className="mb-8 sm:mb-10">
        
        {/* Heading */}
        {section.heading && (
          <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-black mt-6 mb-4 sm:mb-6 leading-tight">
            {section.heading}
          </h3>
        )}

        {/* Paragraph */}
        {section.type === "paragraph" && (
          <p className="text-base sm:text-lg lg:text-[18px] text-[#2C2C2C] leading-7 sm:leading-8 lg:leading-9">
            {section.text}
          </p>
        )}

        {/* List */}
        {section.type === "list" && (
          <ul className="list-disc pl-5 sm:pl-8 space-y-3 sm:space-y-4 text-black text-base sm:text-lg lg:text-[18px] leading-7 sm:leading-8">
            {section.items.map((item, i) => (
              <li key={i}>
                <strong>{item.label}:</strong> {item.desc}
              </li>
            ))}
          </ul>
        )}
      </div>
    ))}
</div>

    </div>
    </>
  );
};

export default BlogDetails;