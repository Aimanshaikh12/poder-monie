import hero from "../assets/hero.png";
import { FaSearch } from "react-icons/fa";
import { Clock3 } from "lucide-react";
import Rectangle315 from "../assets/Rectangle315.png"
import Rectangle317 from "../assets/Rectangle317.png"
import Rectangle319 from "../assets/Rectangle319.png"
import Rectangle321 from "../assets/Rectangle321.png"
import image from "../assets/image.png";
import { Link } from "react-router-dom";
import Rectangle312 from "../assets/Rectangle312.png"
import BlogDetails from "./BlogDetails";
import { BsBook } from 'react-icons/bs';
const articles = [
  {
    id: 1,
    image:image,
    category: "Investment Guide",
    categoryColor: "bg-blue-100 text-blue-700",
    date: "1/30/2025",
    readTime: "5 min read",
    title: "Getting Started with Fixed-Income Investments in Nigeria",
    description:
      "Learn the basics of Treasury Bills, Bonds, and how to start your investment journey with as little as ₦10,000.",
    author: "Adebayo Ogundimu",
  },
  {
    id: 2,
    image: Rectangle312,
    category: "Personal Finance",
    categoryColor: "bg-green-100 text-green-700",
    date: "1/30/2025",
    readTime: "6 min read",
    title: "Getting Started with Fixed-Income Investments in Nigeria",
    description:
      "Learn the basics of Treasury Bills, Bonds, and how to start your investment journey with as little as ₦10,000.",
    author: "Adebayo Ogundimu",
  },

  {
    id: 3,
    image: Rectangle315,
    category: "Personal Finance",
    categoryColor: "bg-green-100 text-green-600",
    readTime: "7 min read",
    title: "Building an Emergency Fund: Your Financial Safety Net",
    description:
      "Discover why every Nigerian needs an emergency fund and how to build one that can weather any storm.",
    author: "Ngozi Amaechi",
  },
  {
    id: 4,
    image: Rectangle317,
    category: "Education",
    categoryColor: "bg-indigo-100 text-indigo-600",
    readTime: "7 min read",
    title: "Understanding Interest Rates: Simple vs Compound Interest",
    description:
      "Master the mathematics of money and understand how different interest calculations affect your returns.",
    author: "Tunde Bakare",
  },
  {
    id: 5,
    image: Rectangle319,
    category: "Investment Guide",
    categoryColor: "bg-blue-100 text-blue-600",
    readTime: "7 min read",
    title: "How to Diversify Your Investment Portfolio",
    description:
      "Learn the importance of diversification and practical strategies to spread risk across different asset classes.",
    author: "Tunde Bakare",
  },
  {
    id: 6,
    image: Rectangle321,
    category: "Industry Insights",
    categoryColor: "bg-red-100 text-red-600",
    readTime: "7 min read",
    title: "The Future of Fintech in Nigeria: 2024 Trends",
    description:
      "Explore the latest developments in Nigerian fintech and what they mean for everyday consumers.",
    author: "Adebayo Ogundimu",
  },
];
const Blog = () => {
  
  const featuredArticles = articles.slice(0, 2); 
  
  
  const latestArticles = articles.slice(2);
  return (
    <>
   {/* Hero Section */}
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
     
<section className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
  <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
    Featured Articles
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
    {featuredArticles.map((article) => (
      <div
        key={article.id}
        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300"
      >
        {/* Image */}
        <div className="relative">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-52 sm:h-60 md:h-64 object-cover"
          />

          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
            Featured
          </span>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-4">
            <span
              className={`${article.categoryColor} px-3 py-1 rounded-full font-medium`}
            >
              {article.category}
            </span>

            {article.date && <span>{article.date}</span>}

            <span className="flex items-center gap-1">
              <Clock3 size={14} />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 leading-snug">
            {article.title}
          </h3>

          {/* Description */}
          <p className="text-gray-700 text-sm sm:text-base mt-3 leading-7">
            {article.description}
          </p>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-6">
            <span className="text-sm text-gray-800 font-medium">
              {article.author}
            </span>

            <Link to={`/blog/${article.id}`}>
              <button className="text-blue-600 text-sm font-semibold hover:underline">
                Read More 
              </button>
            </Link>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* ===================== LATEST ARTICLES SECTION ===================== */}
     <section className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
  <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
    Latest Articles
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
    {latestArticles.map((article) => (
      <div
        key={article.id}
        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
      >
        {/* Image */}
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-52 sm:h-60 md:h-64 object-cover"
        />

        {/* Content */}
        <div className="p-5 sm:p-6">

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-4">
            <span
              className={`${article.categoryColor} px-3 py-1 rounded-full font-medium`}
            >
              {article.category}
            </span>

            <span className="flex items-center gap-1">
              <Clock3 size={14} />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-semibold leading-snug text-gray-900">
            {article.title}
          </h3>

          {/* Description */}
          <p className="text-gray-700 text-sm sm:text-base mt-4 leading-7">
            {article.description}
          </p>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-6">
            <span className="text-sm font-medium text-gray-800">
              {article.author}
            </span>

            <Link to={`/blog/${article.id}`}>
              <button className="text-[#2D5BFF] text-sm font-semibold hover:underline">
                Read More 
              </button>
            </Link>
          </div>

        </div>
      </div>
    ))}
  </div>
</section>
      </>
  )
};
export default Blog;