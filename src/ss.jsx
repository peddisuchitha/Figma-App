// 
import React,{useState,useRef} from 'react';

import { Download, Briefcase, Pen, Rocket,FileText, TrendingUp, Edit3, Monitor } from 'lucide-react';
import "./App.css";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export default function Portfolio() {
   const processes = [
    {id: 1,title: "Research",description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",icon: FileText,bgColor: "bg-purple-600"},
    {id: 2,title: "Analyze",description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",icon: TrendingUp,bgColor: "bg-purple-400"},
    {id: 3, title: "Design",description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",icon: Edit3,bgColor: "bg-purple-600"},
    {id: 4, title: "Launch",description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",icon: Monitor,bgColor: "bg-purple-400"}
  ];
   const [currentSlide, setCurrentSlide] = useState(0);

  const blogPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
      date: "22 Oct, 2020",
      comments: "246 Comments",
      title: "Lorem ipsum dolor sit consea. Nulla purus arcu"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      date: "22 Oct, 2020",
      comments: "246 Comments",
      title: "Lorem ipsum dolor sit consea. Nulla purus arcu"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&q=80",
      date: "22 Oct, 2020",
      comments: "246 Comments",
      title: "Lorem ipsum dolor sit consea. Nulla purus arcu"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80",
      date: "22 Oct, 2020",
      comments: "246 Comments",
      title: "Lorem ipsum dolor sit consea. Nulla purus arcu"
    }
  ];

 const [currentPage, setCurrentPage] = useState(0);
  const scrollContainerRef = useRef(null);
  
  const cards = [
   { id: 1, title: 'Card 1', description: 'Description for card 1' ,image: 'b1.png'},
    { id: 2, title: 'Card 2', description: 'Description for card 2',image: 'b2.png' },
    { id: 3, title: 'Card 3', description: 'Description for card 3' ,image: 'b3.jpg'},
    { id: 4, title: 'Card 4', description: 'Description for card 4' ,image: 'b4.png'},
    { id: 5, title: 'Card 5', description: 'Description for card 5' ,image: 'b1.png'},
    { id: 6, title: 'Card 6', description: 'Description for card 6',image: 'b2.png' },
    { id: 7, title: 'Card 7', description: 'Description for card 7' ,image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400'},
    { id: 8, title: 'Card 8', description: 'Description for card 8',image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400' },
   { id: 9, title: 'Card 2', description: 'Description for card 2',image: 'b2.png' },
    { id: 10, title: 'Card 3', description: 'Description for card 3' ,image: 'b3.jpg'},
    { id: 11, title: 'Card 4', description: 'Description for card 4' ,image: 'b4.png'},
    { id: 12, title: 'Card 5', description: 'Description for card 5' ,image: 'b1.png'},
  ];
   

  const totalPages = 2; // 2 pages of 4 cards each

  const scrollToPage = (pageIndex) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.scrollWidth / totalPages * pageIndex;
      container.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setCurrentPage(pageIndex);
    }
  };
  const services = [
    {
      title: "User Experience (UX)",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulls purna orcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum."
    },
    {
      title: "User Interface (UI)",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulls purna orcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum."
    },
    {
      title: "Web Development",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulls purna orcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum."
    }
  ];
   const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    budget: '',
    subject: '',
    message: ''
  });

  const clients = [
    { name: 'Google', logo: 'Google' },
    { name: 'Dribbble', logo: 'dribbble' },
    { name: 'LinkedIn', logo: 'Linked in' },
    { name: 'Amazon', logo: 'amazon' },
    { name: 'Medium', logo: 'Medium' },
    { name: 'Spotify', logo: 'Spotify' }
  ];

  const testimonials = [
    {
      text: '"Nulla efficitur nisl sit amet velit malesuada dapibus. Duis mollis felis turpis, nec semper odio convallis ac. Curabitur imperdiet semper arcu, a finibus arcu suscipit in. Donec quis placerat nibh. Maecenas est purus, eleifend ac cursus sed, tincidunt ut sapien. Morbi ornare elit at libero suscipit porta."',
      name: 'Esther Howard',
      position: 'Managing Director, ABC company'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br ">
  
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Brooklyn</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">Home</a>
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">About</a>
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">Process</a>
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">Portfolio</a>
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">Blog</a>
              <a href="#" className="text-gray-700 hover:text-purple-600 transition">Services</a>
              <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-purple-800 transition">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>
            <div 
    className="absolute pointer-events-none"
    style={{
      topUp:"300px",
      top: '150px', // Starts right after navbar height
      right: 10,
      width: '400px',
      height: '400px',
      background: 'rgba(218, 77, 241, 0.4)',
      filter: 'blur(150px)',
      borderRadius: '0' // No rounding for sharp corner
    }}
  />
  <div 
    className="absolute pointer-events-none"
    style={{
      
      top: '3000px', // Starts right after navbar height
      right: 0,
       transform: 'rotate(-130.44deg) translate(-40%, 20%)',
      
       background: 'rgba(196, 245, 233, 0.7)',
      filter: 'blur(100px)',
      borderRadius: '0' // No rounding for sharp corner
    }}
  />
  
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
         
      <div 
        className="absolute top-1/3 right-0  pointer-events-none"
        style={{
          background: 'rgba(196, 245, 233, 0.7)',
          filter: 'blur(150px)',
          transform: 'rotate(-130.44deg) translate(-40%, 20%)'
        }}
      />
  
        <div className="grid md:grid-cols-2 gap-12 items-center">
              
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 ">
              Hello, I'm<br />
              <span className="text-gray-800">Brooklyn Gilbert</span>
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              I'm a Freelance <span className="font-semibold">UI/UX Designer</span> and <span className="font-semibold">Developer</span> based in London, England. I strives to build immersive and beautiful web applications through carefully crafted code and user-centric design.
            </p>
            


            {/* Stats */}
         <div className="relative bg-white flex justify-center">
  <div className="flex flex-row justify-center items-center gap-3 sm:gap-4 p-2 sm:p-3 w-full max-w-[648px] h-[106px] bg-[rgba(83, 19, 148, 0.5)]  shadow-sm mx-auto">
    
    {/* Stat 1 */}
    <div className="flex-1 bg-white/60 rounded-xl p-3 sm:p-4 text-center shadow-sm">
      <div className="text-2xl sm:text-3xl font-bold text-purple-600">15 Y.</div>
      <div className="text-xs sm:text-sm text-gray-600 mt-1">Experience</div>
    </div>

    {/* Stat 2 */}
    <div className="flex-1 bg-white/60 rounded-xl p-3 sm:p-4 text-center shadow-sm">
      <div className="text-2xl sm:text-3xl font-bold text-purple-600">250+</div>
      <div className="text-xs sm:text-sm text-gray-600 mt-1">Project Completed</div>
    </div>

    {/* Stat 3 */}
    <div className="flex-1 bg-purple/60 rounded-xl p-3 sm:p-4 text-center shadow-sm">
      <div className="text-2xl sm:text-3xl font-bold text-purple-600">58</div>
      <div className="text-xs sm:text-sm text-gray-600 mt-1">Happy Client</div>
    </div>
  </div>
</div>

          </div>
          {/* //////////////////////hero section image ////////////////*/}
          <div className="flex justify-center ">
            <div className="relative">
              <div className="absolute inset-0  rounded-3xl transform "></div>
              <div>
               <img 
                src="portrait.jpg" 
                alt="Brooklyn Gilbert" 
                className="w-[536px] h-[636px] object-cover  "
                style={{ objectFit: 'cover',}}
              />
              </div>
            </div>
          </div>
          <div 
        className="absolute top-2/1 right-0  pointer-events-none"
        style={{
        background: 'rgba(196, 245, 253, 0.7)',
          filter: 'blur(100px)',
          transform: 'translate(30%, -30%)'
        }}
      />

        </div>
        
       
      </section>
      





 
  {/* Top Section */}
  <div className="relative w-full h-[620px]  bg-white flex items-center justify-center absolute top-0 left-0 w-40 h-40  to-transparent rounded-tl-xl">
    {/* First Card (starts in top section, partially visible) */}
    <div 
        className="absolute top-0 right-0  pointer-events-none"
        style={{
        background: 'rgba(196, 245, 233, 0.7)',
          filter: 'blur(150px)',
          transform: 'translate(70%, -30%)'
        }}
      />




      
      
   <section className="flex justify-center items-center ">
    <div
      className="absolute pointer-events-none"
      style={{
        bottom: '-0px',   // slightly outside bottom edge
        left: '-10px',     // slightly outside left edge
        width: '300px',
        height: '80px',
        background: 'rgba(218, , 241, 0.2)', // 20% opacity
        filter: 'blur(10px)',
        
       
        
      }}
    />
    
    
  <div
  className="w-full max-w-[1320px] bg-white rounded-2xl flex flex-col lg:flex-row justify-center items-center p-6 sm:p-10 lg:p-28 gap-10 lg:gap-[136px]"
  style={{ boxShadow: '0 0 64px rgba(43, 56, 76, 0.1)' }}
>

    {/* Image Section */}
    <div className="relative w-full max-w-[424px]">
      <img
        src="Image.png"
        alt="Brooklyn Gilbert"
        className="w-full h-auto aspect-[424/468] object-cover rounded-2xl"
      />

      {/* Social Icons */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 -bottom-8 sm:-bottom-9 
        w-[200px] sm:w-[240px] md:w-[264px] h-[56px] sm:h-[64px] 
        bg-white flex justify-center items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl"
        style={{ boxShadow: '0px 12px 64px rgba(28, 25, 25, 0.12)' }}
      >
        {/* Example Social Icon */}
              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-full flex items-center justify-center hover:bg-purple-100 transition">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>
                </svg>
              </a>

              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-full flex items-center justify-center hover:bg-purple-100 transition">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.374-12-12-12zm9.029 7.5a10.107 10.107 0 0 1 1.9 5.625 13.984 13.984 0 0 0-2.846-.375c-.273 0-.545.012-.816.036a28.185 28.185 0 0 0-1.163-2.786A10.044 10.044 0 0 1 21.03 7.5zM12 1.071c2.063 0 3.99.643 5.577 1.737a8.96 8.96 0 0 0-3.306 2.318 29.614 29.614 0 0 0-2.316-3.66A10.087 10.087 0 0 1 12 1.072zm-4.194.698c.82 1.163 1.576 2.36 2.262 3.588A43.805 43.805 0 0 1 2.79 6.428a10.107 10.107 0 0 1 5.016-4.66zM1.072 12c0-.112.004-.223.006-.334a42.735 42.735 0 0 0 8.283-1.197c.337.657.66 1.322.965 1.995-2.877.81-5.336 2.372-7.233 4.536A10.052 10.052 0 0 1 1.072 12zm5.05 7.408c1.704-2.04 3.967-3.48 6.66-4.23.479 1.242.9 2.513 1.26 3.81A43.62 43.62 0 0 1 7.41 20.6a10.066 10.066 0 0 1-1.287-1.193zm7.254 2.52a42.54 42.54 0 0 0-1.38-4.238 41.31 41.31 0 0 1 5.605.69 10.05 10.05 0 0 1-4.225 3.547zm5.586-4.735a42.768 42.768 0 0 0-6.134-.75c-.27-.607-.55-1.21-.842-1.807 2.69-.414 5.417-.42 8.136-.018.162.858.252 1.74.252 2.643 0 .096-.003.192-.005.287a43.61 43.61 0 0 0-1.407-.355z"/>
                </svg>
              </a>

              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-full flex items-center justify-center hover:bg-purple-100 transition">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center hover:from-purple-700 hover:to-purple-800 transition">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-full flex items-center justify-center hover:bg-purple-100 transition">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.25-1.91.25H0V4.503h6.938zM3.495 7.19v2.91h3.027c.792 0 1.383-.18 1.77-.49.385-.31.58-.795.58-1.44 0-.338-.06-.63-.18-.878-.12-.247-.29-.44-.5-.586-.21-.145-.46-.246-.753-.304-.295-.058-.622-.088-.98-.088H3.495zm0 5.654v3.448h3.562c.35 0 .674-.033.96-.098.29-.065.54-.167.74-.308.21-.14.37-.328.48-.566.11-.237.17-.524.17-.853 0-.754-.22-1.33-.64-1.723-.42-.394-1.05-.59-1.88-.59H3.495zm13.516-3.61c.7 0 1.316.117 1.85.345.535.23.977.55 1.324.96.348.41.61.893.784 1.44.177.55.265 1.155.265 1.81 0 .12-.004.24-.01.36-.007.12-.018.23-.035.32h-6.46c.063.665.305 1.178.723 1.54.418.36.963.54 1.633.54.52 0 .963-.11 1.325-.33.364-.22.626-.49.785-.81h2.363c-.38 1.09-1 1.93-1.85 2.52-.85.59-1.88.89-3.096.89-.76 0-1.454-.11-2.084-.33-.63-.22-1.177-.54-1.64-.96-.463-.42-.825-.93-1.084-1.53-.26-.6-.39-1.28-.39-2.04 0-.76.13-1.45.39-2.07.26-.62.622-1.15 1.084-1.59.463-.44 1.01-.78 1.64-1.02.63-.24 1.324-.36 2.084-.36zm-2.816 3.14h4.032c-.077-.61-.294-1.083-.65-1.42-.355-.338-.82-.507-1.393-.507-.58 0-1.054.17-1.425.51-.37.34-.57.817-.564 1.418zm5.84-6.65h-5.313v-1.31h5.313v1.31z"/>
                </svg>
              </a>

        {/* Add other social icons similarly */}
      </div>
    </div>

    {/* Content Section */}
    <div className="flex flex-col justify-center w-full text-center lg:text-left px-2 sm:px-0">
      <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-gray-900 mb-4 leading-tight">
        I am Professional User<br />
        Experience Designer
      </h2>
      <p className="text-gray-600 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
        I design and develop services for customers specializing in creating
        stylish, modern websites, web services and online stores. My passion is
        to design digital user experiences.
      </p>
      <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
        I design and develop services for customers specializing in creating
        stylish, modern websites and web services.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 w-full sm:w-auto">
        <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 sm:px-8 py-3 rounded-lg hover:from-purple-700 hover:to-purple-800 transition shadow-md font-medium w-full sm:w-auto">
          My Project
        </button>
        <button className="bg-white border-2 border-purple-200 text-purple-600 px-6 sm:px-8 py-3 rounded-lg hover:bg-purple-50 transition flex items-center justify-center space-x-2 font-medium w-full sm:w-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Download CV</span>
        </button>
      </div>
    </div>
  </div>
</section>


      
    
  </div>
<section className="w-full min-h-screen bg-[#F0F1F3] flex justify-center items-center px-4 py-12 md:px-8 md:py-16 lg:px-12 lg:py-20 xl:px-24">
  <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-10 lg:gap-16 xl:gap-[143px] max-w-[1320px] w-full">
    
    {/* LEFT SIDE - TEXT CONTENT */}
    <div className="flex flex-col items-center lg:items-start gap-4 md:gap-6 w-full lg:max-w-[529px] text-center lg:text-left">
      <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
        Work Process
      </h2>
      <div className="flex flex-col gap-3 md:gap-4">
        <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum. Suspendis imperdiet.
        </p>
        <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non.
        </p>
      </div>
    </div>

    {/* RIGHT SIDE - 4 CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full lg:w-[648px]">
      {processes.map((process) => {
        const IconComponent = process.icon;
        return (
          <div
            key={process.id}
            className="flex flex-col items-center lg:items-start text-center lg:text-left p-6 md:p-8 gap-4 md:gap-6 lg:gap-8 bg-white rounded-[12px] shadow-[32px_32px_124px_rgba(43,56,76,0.1)] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            {/* ICON */}
            <div className={`${process.bgColor} w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center`}>
              <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-white" />
            </div>
            
            {/* TITLE */}
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900">
              {process.id}. {process.title}
            </h3>
            
            {/* DESCRIPTION */}
            <p className="text-gray-600 text-xs md:text-sm lg:text-base leading-relaxed">
              {process.description}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>


 <div>
  
 </div>

 
    <section className="w-full bg-gradient-to-b from-white via-white to-[#f5f3ff] py-20 px-4 sm:px-6 lg:px-20">
  <div className="max-w-7xl mx-auto text-center mb-12">
    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
      Portfolio
    </h2>
    <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto">
      There are many variations of passages of Lorem Ipsum available,
      but the majority have suffered alteration.
    </p>
  </div>

  {/* ✅ Grid Section */}
  <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
    {/* Card 1 */}
    <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="pro.jpg" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div>
       <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="2.png" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div> <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="3.png" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div> <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="4.png" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div> <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="5.png" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div>
     <div className="flex flex-col justify-center items-center w-full max-w-[400px] bg-white border border-[#E6E8EB] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img src="6.png" alt="Product Admin Dashboard" className="w-full h-56 object-cover" />
      <div className="p-6 text-left">
        <p className="text-xs font-semibold text-gray-400 mb-2 tracking-wider">UI-UX DESIGN</p>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Product Admin Dashboard</h3>
        <p className="text-gray-500 text-sm mb-4">
          Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.
        </p>
        <button className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
          Case Study →
        </button>
      </div>
    </div>
    {/* Repeat for Cards 2–6 */}
    {/* You can just duplicate this div and change image/text content */}
  </div>

  {/* Button */}
  <div className="flex justify-center mt-12">
    <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition">
      More Project
    </button>
  </div>
</section>

  







<div class="flex flex-col justify-center items-center px-[650px] py-[100px] gap-8 w-[1921px] h-[472px] bg-[#132238]
sm:px-6 sm:py-16 sm:w-full sm:h-auto text-center">

  <h1 class="text-white font-[600] text-[48px] leading-[56px] font-['Work Sans'] sm:text-[28px] sm:leading-[36px]">
    Do you have Project Idea? <br /> Let's discuss your project!
  </h1>

  <p class="max-w-[581px] h-[48px] text-[18px] leading-[24px] font-work-sans font-normal text-center text-[#A5ACB5]">
  There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.
</p>


  <button
    class="flex flex-row justify-center items-center gap-3 px-6 py-3 w-[240px] h-[48px] bg-[#A53DFF] text-white font-semibold rounded-md hover:bg-[#9228e9] transition">
    Let’s work Together 
    <img src="Vector.png" alt="arrow" class="w-3 h-3" />
  </button>
</div>



<div 
      className="flex flex-col justify-end items-center py-12 md:py-20 lg:py-[100px] gap-6 md:gap-8 lg:gap-[24px] w-full max-w-[1920px] min-h-[600px] md:min-h-[700px] lg:h-[784px]"
      style={{
        background: 'linear-gradient(135deg, #e0c3fc 0%, #f0e6ff 25%, #e6f7ff 50%, #d4f5e9 75%, #c3fcf2 100%)'
      }}
    >
      <div className="flex flex-col justify-center items-center w-full px-4 md:px-8 lg:px-[300px] gap-8 md:gap-12 lg:gap-[70px]">
        
        {/* Header Section */}
        <div className="w-full max-w-7xl mx-auto text-center px-4 mb-4 md:mb-6 lg:mb-0">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4 lg:mb-6">
            Blog
          </h2>
          <p className="text-gray-500 text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-2 md:px-4 lg:px-0 leading-relaxed">
            There are many variations of passages of Lorem Ipsum available,
            but the majority have suffered alteration.
          </p>
        </div>

        {/* Cards Container */}
        <div className="w-full max-w-[1344px] mx-auto">
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto scroll-smooth px-4 md:px-6 lg:px-0 py-5"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              scrollSnapType: 'x mandatory'
            }}
          >
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex-shrink-0 w-[calc(100vw-32px)] sm:w-[280px] md:w-[calc(50vw-48px)] lg:w-[312px]"
                style={{
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0px 0px 24px',
                  gap: '24px',
                  height: '350px',
                  background: '#FFFFFF',
                  border: '1px solid #F0F1F3',
                  borderRadius: '8px',
                  flex: 'none',
                  scrollSnapAlign: 'start'
                }}
              >
                <div 
                  className="w-full h-[200px] overflow-hidden"
                  style={{
                    borderRadius: '8px 8px 0 0'
                  }}
                >
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dot Navigation */}
<div className="flex justify-center items-center gap-3 mt-6 md:mt-8 w-full">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToPage(index)}
                aria-label={`Go to page ${index + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer border-0 ${
                  currentPage === index
                    ? "w-[30px] h-[12px] bg-indigo-500"
                    : "w-[12px] h-[12px] bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
            <button
                  onClick={() => scrollToPage(2)} // optional: or leave without click
                     aria-label="Extra gray dot"
                      className="w-[12px] h-[12px]  rounded-full bg-gray-300 transition-all duration-300 border-0 cursor-default"
                     />
          </div>
        </div>
       


      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      </div>


 <div className="w-full min-h-screen bg-[#F0F1F3] flex items-center justify-center px-6 py-24 lg:px-16 lg:py-32">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-24 xl:gap-36">
        {/* Left Side - Content */}
       <div className="w-full lg:w-auto flex flex-col items-center lg:items-start gap-8 lg:gap-12 text-center lg:text-left">
  {/* Text Section */}
  <div className="flex flex-col items-center lg:items-start gap-4 md:gap-6 w-full lg:max-w-[529px]">
    <h2 className="text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
      What I do?
    </h2>

    <div className="flex flex-col gap-3 md:gap-4">
      <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum. Suspendis imperdiet.
      </p>
      <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non.
      </p>
    </div>
  </div>

  {/* Button */}
  <button className="bg-purple-600 hover:bg-purple-700  text-white font-medium px-8 py-3 rounded transition-colors duration-200 md:mx-auto lg:mx-0">
    Say Hello!
  </button>
</div>


        {/* Right Side - Service Cards */}
        <div className="w-full lg:w-auto flex flex-col gap-6">
  {services.map((service, index) => (
    <div
      key={index}
      className="w-full lg:w-[648px] bg-white rounded-md shadow-[0_32px_96px_rgba(28,25,25,0.16)] p-8 flex flex-col gap-4 hover:shadow-[0_36px_104px_rgba(28,25,25,0.2)] transition-shadow duration-300"
    >
      {/* Left Border Container */}
      <div className="border-l-4 left-0 top-0 border-purple-600 pl-4 rounded-sm">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {service.title}
        </h3>
        <p className="text-gray-600 text-base leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  ))}
</div>

</div>
    </div>


 <div className="w-full bg-white">
      {/* Happy Clients Section */}
      <section className="w-full py-16 lg:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Happy Clients
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration.
            </p>
          </div>

          {/* Client Logos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 items-center justify-items-center">
            {clients.map((client, index) => (
              <div key={index} className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300">
                <span className="text-2xl font-semibold text-gray-600">{client.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="w-full py-16 lg:py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Testimonial
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration.
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-lg p-8 lg:p-12 text-center">
            <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
              {testimonials[activeTestimonial].text}
            </p>
            <h4 className="text-xl font-bold text-gray-900 mb-1">
              {testimonials[activeTestimonial].name}
            </h4>
            <p className="text-gray-600 text-sm mb-6">
              {testimonials[activeTestimonial].position}
            </p>
            
            {/* Pagination Dots */}
            <div className="flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeTestimonial 
                      ? 'w-8 bg-purple-600' 
                      : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-16 lg:py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Side - Info */}
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Let's discuss your Project
                </h2>
                <p className="text-gray-600 mb-8">
                  There are many variations of passages of Lorem Ipsum available,
                  but the majority have suffered alteration.
                </p>

                {/* Contact Info */}
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-600 rounded flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600 text-sm">New Mexico 31134</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">My Email</p>
                      <p className="text-gray-600 text-sm">mymail@mail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Call Me Now</p>
                      <p className="text-gray-600 text-sm">00 3434 00000</p>
                    </div>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="flex gap-3 mt-8">
                  <button className="w-10 h-10 bg-purple-600 rounded flex items-center justify-center hover:bg-purple-700 transition-colors">
                    <Facebook className="w-5 h-5 text-white" />
                  </button>
                  <button className="w-10 h-10 bg-purple-100 rounded flex items-center justify-center hover:bg-purple-200 transition-colors">
                    <Twitter className="w-5 h-5 text-purple-600" />
                  </button>
                  <button className="w-10 h-10 bg-purple-100 rounded flex items-center justify-center hover:bg-purple-200 transition-colors">
                    <Instagram className="w-5 h-5 text-purple-600" />
                  </button>
                  <button className="w-10 h-10 bg-purple-100 rounded flex items-center justify-center hover:bg-purple-200 transition-colors">
                    <Linkedin className="w-5 h-5 text-purple-600" />
                  </button>
                </div>
              </div>

              {/* Right Side - Form */}
              <div>
                <p className="text-gray-600 mb-6">
                  There are many variations of passages of Lorem Ipsum available,
                  but the majority have suffered alteration.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name*
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Budget*
                      </label>
                      <input
                        type="text"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject*
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message*
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2"
                  >
                    Submit
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-800 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold">Brooklyn</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
            <a href="#services" className="hover:text-purple-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-purple-400 transition-colors">Process</a>
            <a href="#portfolio" className="hover:text-purple-400 transition-colors">Portfolio</a>
            <a href="#blog" className="hover:text-purple-400 transition-colors">Blog</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
          </nav>

          <p className="text-sm text-gray-400">
            Copyright © 2022 PIXL.
          </p>
        </div>
      </footer>
    </div>











































































  </div>

  );
}