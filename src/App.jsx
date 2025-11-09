import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Send, Lightbulb, PenTool, Code, Rocket, X,FileText, TrendingUp, Edit3, Monitor } from 'lucide-react';

export default function Portfolio() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', content: '' });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  const [formData, setFormData] = useState({name: '', email: '', location: '', budget: '', subject: '', message: '' });
  const scrollContainerRef = useRef(null);

const processes = [
  {id: 1, title: "Research",description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",image: "notes.png",bgColor: "bg-purple-600", },
  { id: 2, title: "Analyze",description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",image: "growth graph.png",bgColor: "bg-purple-200/50", },
  { id: 3, title: "Design",description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",image: "Pencil.png",bgColor: "bg-purple-200/50",},
  { id: 4, title: "Launch",description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.",image: "computer.png",bgColor: "bg-purple-200/50",},
];

 
    const cards = [
   { id: 1, title: '22 Oct, 2020/246 ', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'b1.png'},
    { id: 2, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu',image: 'b2.png' },
    { id: 3, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'b3.jpg'},
    { id: 4, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'b4.png'},
    { id: 5, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'b1.png'},
    { id: 6, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu',image: 'b2.png' },
    { id: 7, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400'},
    { id: 8, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu',image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400' },
   { id: 9, title: '22 Oct, 2020/246', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu',image: 'b2.png' },
    { id: 10, title: 'Card 3', description: 'Lorem ipsum dolor sit consea. Nulla purus arcu' ,image: 'b3.jpg'},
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
   const scrollToSection = (sectionId) => {
    setCurrentPage(sectionId);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const testimonials = [
    { name: 'Esther Howard', position: 'CEO, TechCorp', text: 'Nulla efficitur nisl sit amet velit malesuada dapibus. Duis mollis felis turpis, nec semper odio convallis at. Curabitur imperdiet semper arcu, a finibus arcu suscipit in. Donec quis placerat nibh. Maecenas est purus, eleifend ac cursus sed, tincidunt ut sapien.Morbi ornare elit at libero suscipit porta.' },
    { name: 'Sarah Johnson', position: 'Marketing Director, StartupXYZ', text: 'Brooklyn transformed our digital presence completely. Professional, creative, and results-driven.' },
    { name: 'Michael Chen', position: 'Founder, DesignHub', text: 'Exceptional work quality and timely delivery. Would highly recommend for any design project.' }
  ];
 const clients = [
    { name: 'Google', logo: 'Google' },
    { name: 'Dribbble', logo: 'dribbble' },
    { name: 'LinkedIn', logo: 'Linked in' },
    { name: 'Amazon', logo: 'amazon' },
    { name: 'Medium', logo: 'Medium' },
    { name: 'Spotify', logo: 'Spotify' }
  ];

  const services = [
    { title: 'UI/UX Design', description: 'Creating intuitive and beautiful user interfaces that engage and delight users while maintaining functionality.' },
    { title: 'Web Development', description: 'Building responsive, fast, and secure websites using modern technologies and best practices.' },
    { title: 'Mobile App Design', description: 'Designing seamless mobile experiences that work perfectly across all devices and platforms.' }
  ];

  const portfolioItems = [
    { id: 1, image: 'pro.jpg', title: 'Product Admin Dashboard', category: 'UI-UX DESIGN' },
    { id: 2, image: '2.png', title: 'E-Commerce Platform', category: 'UI-UX DESIGN' },
    { id: 3, image: '3.png', title: 'Mobile Banking App', category: 'UI-UX DESIGN' },
    { id: 4, image: '4.png', title: 'Social Media Dashboard', category: 'UI-UX DESIGN' },
    { id: 5, image: '5.png', title: 'Analytics Platform', category: 'UI-UX DESIGN' },
    { id: 6, image: '6.png', title: 'Healthcare Portal', category: 'UI-UX DESIGN' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

 
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setModalContent({
      title: 'Success!',
      content: 'Your message has been successfully submitted. We will get back to you soon!'
    });
    setShowModal(true);
    setFormData({ name: '', email: '', location: '', budget: '', subject: '', message: '' });
  };
//////////////////////////////////////////////////
  const openProcessModal = (process) => {
    setModalContent({
      title: `${process.id}. ${process.title}`,
      content: process.description
    });
    setShowModal(true);
  };

  const openCaseStudy = (item) => {
    setModalContent({title: item.title,
      content: `This project involved comprehensive research, innovative design solutions, and modern development practices. The result was a user-friendly platform that increased engagement by 150% and improved conversion rates significantly. Technologies used: React, Node.js, MongoDB, and modern design tools.`
    });
    setShowModal(true);
  };


 const Modal = ({ show, onClose, title, content }) => {
    if (!show) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full p-6 md:p-8 relative animate-fadeIn">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">{content}</p>
          <button onClick={onClose} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition-colors">
            OK
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br">
      <Modal show={showModal} onClose={() => setShowModal(false)} title={modalContent.title} content={modalContent.content} />
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Brooklyn</span>
            </div>
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-purple-600 transition">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-purple-600 transition">About</button>
              <button onClick={() => scrollToSection('process')} className="text-gray-700 hover:text-purple-600 transition">Process</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-gray-700 hover:text-purple-600 transition">Portfolio</button>
              <button onClick={() => scrollToSection('blog')} className="text-gray-700 hover:text-purple-600 transition">Blog</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-purple-600 transition">Services</button>
              <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-purple-800 transition">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 relative">
        <div class="absolute   bg-gradient-to-tr from-pink-500 to-cyan-400/40 blur-[300px] rotate-[-130.44deg] rounded-full"></div>

        <div class=" bg-gradient-to-b from-purple-500 via-purple-400 to-cyan-300 blur-md rounded-full mx-auto"></div>

       <div 
        className="absolute top-1/3 right-0  pointer-events-none"
        style={{ background: 'linear-gradient(pink, #e0c3fc 0%, #f0e6ff 25%, #e6f7ff 50%, #d4f5e9 75%, #c3fcf2 100%)' }}/>
       
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Hello, I'm<br />
              <span className="text-gray-800">Brooklyn Gilbert</span>
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              I'm a Freelance <span className="font-semibold">UI/UX Designer</span> and <span className="font-semibold">Developer</span> based in London, England.
            </p>
           <div className="flex justify-center md:justify-start">
  <div className="flex gap-3 p-0 w-[648px] h-[106px] bg-[rgba(237,216,255,0.5)] border border-white rounded-[6px] items-stretch justify-center">
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <div className="text-2xl md:text-3xl font-bold text-gray-700">15 Y.</div>
      <div className="text-xs md:text-sm text-gray-500 mt-1">Experience</div>
    </div>
    <div className="w-[2px] gap-3 h-full bg-white opacity-80"></div>
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <div className="text-2xl md:text-3xl font-bold text-gray-700">250+</div>
      <div className="text-xs md:text-sm text-gray-500 mt-1">Projects</div>
    </div>
    <div className="w-[2px] h-full bg-white semisold opacity-90"></div>
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <div className="text-2xl md:text-3xl font-bold text-gray-700">58</div>
      <div className="text-xs md:text-sm text-gray-500 mt-1">Clients</div>
    </div>
  </div>
</div>
</div>
          <div className="flex justify-center ">
            <div className="relative">
              <div className="absolute inset-0  rounded-3xl transform "></div>
              <div>
               <img  src="portrait.jpg" alt="Brooklyn Gilbert"  className="w-[536px] h-[636px] object-cover  "style={{ objectFit: 'cover',}}/>
              </div>
            </div>
             <div className="absolute top-2/1 right-0  pointer-events-none" style={{background: 'rgba(196, 245, 253, 0.7)',filter: 'blur(100px)', transform: 'translate(30%, -30%)'}}/>
          </div>
           <div className="absolute top-2/1 right-0  pointer-events-none" style={{background: 'rgba(196, 245, 253, 0.7)',filter: 'blur(100px)', transform: 'translate(30%, -30%)'}}/>
        </div>
      </section>
    <div className="relative w-full h-[520px]  bg-white flex items-center justify-center absolute top-0 left-0 w-40 h-40  to-transparent rounded-tl-xl">
    <div className="absolute top-0 right-0  pointer-events-none" style={{background: 'rgba(196, 245, 233, 0.7)',filter: 'blur(150px)',transform: 'translate(70%, -30%)' }}/>
      <section id="about" className="flex justify-center items-center ">
    <div className="absolute pointer-events-none" style={{bottom: '-0px',   left: '-10px',    width: '300px',  height: '80px',background: 'rgba(218, , 241, 0.2)', filter: 'blur(10px)', }}/>
    <div className="w-full max-w-[1320px] bg-white rounded-2xl flex flex-col lg:flex-row justify-center items-center p-6 sm:p-10 lg:p-28 gap-10 lg:gap-[136px]" style={{ boxShadow: '0 0 64px rgba(43, 56, 76, 0.1)' }}>
<div className="relative w-full max-w-[424px]">
  <img src="Image.png"alt="Brooklyn Gilbert" className="w-full h-auto aspect-[424/468] object-cover rounded-2xl"/>
<div className="absolute left-1/2 transform -translate-x-1/2 -bottom-8 sm:-bottom-9  w-[200px] sm:w-[240px] md:w-[264px] h-[56px] sm:h-[64px] bg-white flex justify-center items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl"
      style={{ boxShadow: '0px 12px 64px rgba(28, 25, 25, 0.12)' }}
      >
        {/* Example Social Icon */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="  flex items-center justify-center hover:bg-purple-600 transition">
                <Facebook className="w-5 h-5 icon-bold text-purple-600" />
                  </a>
              <a href="https://twitter.com" className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-purple-100 transition">
                            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.374-12-12-12zm9.029 7.5a10.107 10.107 0 0 1 1.9 5.625 13.984 13.984 0 0 0-2.846-.375c-.273 0-.545.012-.816.036a28.185 28.185 0 0 0-1.163-2.786A10.044 10.044 0 0 1 21.03 7.5zM12 1.071c2.063 0 3.99.643 5.577 1.737a8.96 8.96 0 0 0-3.306 2.318 29.614 29.614 0 0 0-2.316-3.66A10.087 10.087 0 0 1 12 1.072zm-4.194.698c.82 1.163 1.576 2.36 2.262 3.588A43.805 43.805 0 0 1 2.79 6.428a10.107 10.107 0 0 1 5.016-4.66zM1.072 12c0-.112.004-.223.006-.334a42.735 42.735 0 0 0 8.283-1.197c.337.657.66 1.322.965 1.995-2.877.81-5.336 2.372-7.233 4.536A10.052 10.052 0 0 1 1.072 12zm5.05 7.408c1.704-2.04 3.967-3.48 6.66-4.23.479 1.242.9 2.513 1.26 3.81A43.62 43.62 0 0 1 7.41 20.6a10.066 10.066 0 0 1-1.287-1.193zm7.254 2.52a42.54 42.54 0 0 0-1.38-4.238 41.31 41.31 0 0 1 5.605.69 10.05 10.05 0 0 1-4.225 3.547zm5.586-4.735a42.768 42.768 0 0 0-6.134-.75c-.27-.607-.55-1.21-.842-1.807 2.69-.414 5.417-.42 8.136-.018.162.858.252 1.74.252 2.643 0 .096-.003.192-.005.287a43.61 43.61 0 0 0-1.407-.355z"/> </svg>
                             </a>
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12  flex items-center justify-center hover:bg-purple-100 transition">
                              <Instagram className="w-5 h-5 text-purple-600" /></a>
                              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] boxShadow-[ 0px 12px 64px rgba(28, 25, 25, 0.12)] bg-gradient-to-br from-purple-600 to-purple-700 full rounded-[4px] flex items-center justify-center hover:from-purple-700 hover:to-purple-800 transition">
                                <Linkedin className="w-5 h-5 text-white" /></a>
                       <a href="https://www.behance.net/" className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-purple-100 transition">
                          <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.25-1.91.25H0V4.503h6.938zM3.495 7.19v2.91h3.027c.792 0 1.383-.18 1.77-.49.385-.31.58-.795.58-1.44 0-.338-.06-.63-.18-.878-.12-.247-.29-.44-.5-.586-.21-.145-.46-.246-.753-.304-.295-.058-.622-.088-.98-.088H3.495zm0 5.654v3.448h3.562c.35 0 .674-.033.96-.098.29-.065.54-.167.74-.308.21-.14.37-.328.48-.566.11-.237.17-.524.17-.853 0-.754-.22-1.33-.64-1.723-.42-.394-1.05-.59-1.88-.59H3.495zm13.516-3.61c.7 0 1.316.117 1.85.345.535.23.977.55 1.324.96.348.41.61.893.784 1.44.177.55.265 1.155.265 1.81 0 .12-.004.24-.01.36-.007.12-.018.23-.035.32h-6.46c.063.665.305 1.178.723 1.54.418.36.963.54 1.633.54.52 0 .963-.11 1.325-.33.364-.22.626-.49.785-.81h2.363c-.38 1.09-1 1.93-1.85 2.52-.85.59-1.88.89-3.096.89-.76 0-1.454-.11-2.084-.33-.63-.22-1.177-.54-1.64-.96-.463-.42-.825-.93-1.084-1.53-.26-.6-.39-1.28-.39-2.04 0-.76.13-1.45.39-2.07.26-.62.622-1.15 1.084-1.59.463-.44 1.01-.78 1.64-1.02.63-.24 1.324-.36 2.084-.36zm-2.816 3.14h4.032c-.077-.61-.294-1.083-.65-1.42-.355-.338-.82-.507-1.393-.507-.58 0-1.054.17-1.425.51-.37.34-.57.817-.564 1.418zm5.84-6.65h-5.313v-1.31h5.313v1.31z"/>
                </svg>
              </a> </div>
    </div>
 {/* Content Section */}
    <div className="flex flex-col justify-center w-full text-center lg:text-left px-2 sm:px-0">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">I am Professional User Experience Designer</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">I design and develop services for customers specializing in creating stylish, modern websites, web services and online stores.</p>
              <p className="text-gray-600 mb-8 leading-relaxed">My passion is to design digital user experiences through bold interfaces.</p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 w-full sm:w-auto">
         <button onClick={() => setModalContent({ title: 'My Projects', content: 'Explore my diverse portfolio showcasing web applications, mobile designs, and UI/UX projects that have helped businesses grow and succeed.' }) || setShowModal(true)} className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-purple-800 transition">
          My Project</button>
       <a href="/resume.pdf" download className="bg-white border-2 border-purple-200 text-purple-600 px-8 py-3 rounded-lg hover:bg-purple-50 transition flex items-center justify-center gap-2">
        <span>Download CV</span> </a>
      </div>
    </div>
  </div>
</section>
</div>

      {/* Process Section */}
      <section id="process" className="w-full min-h-screen bg-[#F0F1F3] flex justify-center items-center px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 max-w-7xl xl:gap-[143px] max-w-[1320px] w-full">
          <div className="flex flex-col gap-6 w-full lg:max-w-md text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Work Process</h2>
            <p className="text-gray-600 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum. Suspendis imperdiet,</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non.</p>
          </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full lg:w-[648px]">
      {processes.map((process) => (
        <div key={process.id} className="flex flex-col items-center lg:items-start text-center lg:text-left p-6 md:p-8 gap-4 md:gap-6 lg:gap-8 bg-white rounded-[12px] shadow-[32px_32px_124px_rgba(43,56,76,0.1)] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className={`${process.bgColor} w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center overflow-hidden`}>
            <img src={process.image} alt={process.title} className="w-8 h-8 md:w-10 md:h-10 object-contain"/>
          </div><h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900"> {process.id}. {process.title}</h3>
          <p className="text-gray-600 text-xs md:text-sm lg:text-base leading-relaxed">  {process.description}</p></div>))}
    </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="w-full bg-gradient-to-b from-white to-purple-50 py-12 md:py-20 px-4">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Portfolio</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all">
              <img src={item.image} alt={item.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <p className="text-xs font-semibold text-gray-400 mb-2">{item.category}</p>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-4">Vivamus eleifend convallis ante, non pharetra libero molestie laoreet.</p>
                <button onClick={() => openCaseStudy(item)} className="text-sm font-semibold text-purple-600 border border-purple-200 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
                  Case Study →
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition">More Project</button>
        </div>
      </section>

      {/* CTA Section */}
      <div className="w-full bg-gray-800 text-white py-16 md:py-24 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-semibold mb-6">Do you have Project Idea?<br />Let's discuss your project!</h1>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
        <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition inline-flex items-center gap-2">
          Let's work Together →
        </button>
      </div>

      {/* Blog Section */}
      <section id="blog" className="w-full py-16 md:py-24 px-4" style={{ background: 'linear-gradient(135deg, #e0c3fc 0%, #f0e6ff 25%, #e6f7ff 50%, #d4f5e9 75%, #c3fcf2 100%)' }}>
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Blog</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">There are many variations of passages of Lorem Ipsum available.</p>
        </div>
         <div className="w-full max-w-[1344px] mx-auto">
          <div  ref={scrollContainerRef} className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto scroll-smooth px-4 md:px-6 lg:px-0 py-5"
            style={{  scrollbarWidth: 'none',msOverflowStyle: 'none',scrollSnapType: 'x mandatory' }}>
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex-shrink-0 w-[calc(100vw-32px)] sm:w-[280px] md:w-[calc(50vw-48px)] lg:w-[312px]"
                style={{boxSizing: 'border-box', display: 'flex',flexDirection: 'column',padding: '0px 0px 24px', gap: '24px', height: '350px',background: '#FFFFFF',border: '1px solid #F0F1F3',borderRadius: '8px',flex: 'none',scrollSnapAlign: 'start'}} >
                <div className="w-full h-[200px] overflow-hidden"style={{borderRadius: '8px 8px 0 0'}}>
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover"/>
                </div>
                <div className="px-6 text-center"><p className="  text-gray-500 mb-2">{card.title}</p>
                  <h2 className="text-lg font-semibold text-gray-900">{card.description}</h2>
                </div>
              </div> ))}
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
            <button onClick={() => scrollToPage(2)} aria-label="Extra gray dot" className="w-[12px] h-[12px]  rounded-full bg-gray-300 transition-all duration-300 border-0 cursor-default" />
          </div>
        </div>
       
      </section>

      {/* Services Section */}
      <section id="services" className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16 md:py-24">
        <div className="max-w-7xl flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div className="flex flex-col gap-8 w-full lg:max-w-md text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">What I do?</h2>
            <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed"> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum. Suspendis imperdiet.</p>
            <p className="text-gray-600 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non.</p>
          <button onClick={() =>setModalContent({ title: "Services",content: "UI/UX Design • Web Development • Mobile App Design • Brand Identity • Digital Marketing • Consultation",}) || setShowModal(true)}className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded transition duration-200 w-full sm:w-auto md:mx-auto  lg:ml-0 lg:mr-auto lg:block">
              Say Hello!</button>
        </div>
          <div className="flex flex-col gap-6 w-full lg:w-auto">
            {services.map((service, index) => (
              <div key={index} className="w-full lg:w-[600px] bg-white rounded-md shadow-xl p-8 border-l-4 border-purple-600 hover:shadow-2xl transition">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Clients */}
      <section className="w-full py-16 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Happy Clients</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">There are many variations of passages of Lorem Ipsum available.</p>
          </div>
          <div className="flex justify-center items-center gap-12 flex-wrap">
            {clients.map((client, index) => (
              <div key={index} className="text-2xl font-semibold text-gray-400 hover:text-gray-600 transition">{client.logo}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="w-full py-16 bg-gray-50 px-4 ">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Testimonial</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">There are many variations of passages of Lorem Ipsu available. <br></br>but the majority have suffered alte.</p>
          </div>
          <div className="bg-white rounded-lg p-8 md:p-12 text-center shadow-lg">
            <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">"{testimonials[activeTestimonial].text}"</p>
            <h4 className="text-xl font-bold text-gray-900 mb-1">{testimonials[activeTestimonial].name}</h4>
            <p className="text-gray-600 text-sm mb-6">{testimonials[activeTestimonial].position}</p>
            <div className="flex justify-centerbg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-50 blur-3xl opacity-70"></div>
            <div className="flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button key={index} onClick={() => setActiveTestimonial(index)} className={`h-2 rounded-full transition-all ${index === activeTestimonial ? 'w-8 bg-purple-600' : 'w-2 bg-gray-300'}`} />
              ))}
            </div>
             <div className="flex justify-centerbg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-50 blur-3xl opacity-70"></div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-20 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Let's discuss your Project</h2>
                <p className="text-gray-600 mb-8">There are many variations of passages of Lorem Ipsu available.<br></br> but the majority have suffered alte.</p>
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4 items-start">
                    <div className="w-16 h-16 bg-purple-600 rounded flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div className="bg-white shadow-lg rounded-xl p-4 flex-1">
                      <p className=" text-gray-400">Address</p>
                      
                      <p className="text-gray-900 font-[#132238] text-sm">New Mexico 31134</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-16 h-16 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-purple-600" />
                    </div>
                    <div>
                     <p className=" b text-gray-400">My Email</p>
                    <p className="text-gray-900 font-[#132238] text-sm">mymail@mail.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-16 h-16 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7 text-purple-600" />
                    </div>
                    <div>
                      <p className=" text-gray-400">Call Me Now</p>
                     <p className="text-gray-900 font-[#132238] text-sm">00 3434 00000</p>
                     </div>
</div>
</div>
                    
                                    {/* Social Icons */}
                                  <div className="flex gap-3 mt-8">
                                      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] boxShadow-[ 0px 12px 64px rgba(28, 25, 25, 0.12)] bg-gradient-to-br from-purple-600 to-purple-700  rounded-[4px] flex items-center  justify-center hover:from-purple-700 hover:to-purple-800 transition">
                                <Facebook className="w-5 h-5  items-center justify-center text-white text-purple-600" />
                              </a>
                              <a href="https://twitter.com" className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-purple-100 transition">
                             <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.374-12-12-12zm9.029 7.5a10.107 10.107 0 0 1 1.9 5.625 13.984 13.984 0 0 0-2.846-.375c-.273 0-.545.012-.816.036a28.185 28.185 0 0 0-1.163-2.786A10.044 10.044 0 0 1 21.03 7.5zM12 1.071c2.063 0 3.99.643 5.577 1.737a8.96 8.96 0 0 0-3.306 2.318 29.614 29.614 0 0 0-2.316-3.66A10.087 10.087 0 0 1 12 1.072zm-4.194.698c.82 1.163 1.576 2.36 2.262 3.588A43.805 43.805 0 0 1 2.79 6.428a10.107 10.107 0 0 1 5.016-4.66zM1.072 12c0-.112.004-.223.006-.334a42.735 42.735 0 0 0 8.283-1.197c.337.657.66 1.322.965 1.995-2.877.81-5.336 2.372-7.233 4.536A10.052 10.052 0 0 1 1.072 12zm5.05 7.408c1.704-2.04 3.967-3.48 6.66-4.23.479 1.242.9 2.513 1.26 3.81A43.62 43.62 0 0 1 7.41 20.6a10.066 10.066 0 0 1-1.287-1.193zm7.254 2.52a42.54 42.54 0 0 0-1.38-4.238 41.31 41.31 0 0 1 5.605.69 10.05 10.05 0 0 1-4.225 3.547zm5.586-4.735a42.768 42.768 0 0 0-6.134-.75c-.27-.607-.55-1.21-.842-1.807 2.69-.414 5.417-.42 8.136-.018.162.858.252 1.74.252 2.643 0 .096-.003.192-.005.287a43.61 43.61 0 0 0-1.407-.355z"/>
                           </svg>
                             </a>
                             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12  flex items-center justify-center hover:bg-purple-100 transition">
                                <Instagram className="w-5 h-5 text-purple-600" />
                              </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center transition transform hover:scale-110">
                           <Linkedin className="w-6 h-6 text-purple-600 hover:text-purple-800 transition-colors duration-300" /></a>
                         <a href="https://www.behance.net/" className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-purple-100 transition">
                          <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.25-1.91.25H0V4.503h6.938zM3.495 7.19v2.91h3.027c.792 0 1.383-.18 1.77-.49.385-.31.58-.795.58-1.44 0-.338-.06-.63-.18-.878-.12-.247-.29-.44-.5-.586-.21-.145-.46-.246-.753-.304-.295-.058-.622-.088-.98-.088H3.495zm0 5.654v3.448h3.562c.35 0 .674-.033.96-.098.29-.065.54-.167.74-.308.21-.14.37-.328.48-.566.11-.237.17-.524.17-.853 0-.754-.22-1.33-.64-1.723-.42-.394-1.05-.59-1.88-.59H3.495zm13.516-3.61c.7 0 1.316.117 1.85.345.535.23.977.55 1.324.96.348.41.61.893.784 1.44.177.55.265 1.155.265 1.81 0 .12-.004.24-.01.36-.007.12-.018.23-.035.32h-6.46c.063.665.305 1.178.723 1.54.418.36.963.54 1.633.54.52 0 .963-.11 1.325-.33.364-.22.626-.49.785-.81h2.363c-.38 1.09-1 1.93-1.85 2.52-.85.59-1.88.89-3.096.89-.76 0-1.454-.11-2.084-.33-.63-.22-1.177-.54-1.64-.96-.463-.42-.825-.93-1.084-1.53-.26-.6-.39-1.28-.39-2.04 0-.76.13-1.45.39-2.07.26-.62.622-1.15 1.084-1.59.463-.44 1.01-.78 1.64-1.02.63-.24 1.324-.36 2.084-.36zm-2.816 3.14h4.032c-.077-.61-.294-1.083-.65-1.42-.355-.338-.82-.507-1.393-.507-.58 0-1.054.17-1.425.51-.37.34-.57.817-.564 1.418zm5.84-6.65h-5.313v-1.31h5.313v1.31z"/>
                </svg>
              </a>
</div>
 </div>
                    
                                  {/* Right Side - Form */}
                                 <div>
                                    <p className="text-gray-600 space-y-4 mb-6">
                                      There are many variations of passages of Lorem Ipsu available. <br></br>but the majority have suffered alte.
                                    </p>
                    
                                    <div className="space-y-4">
                                      <div>
                                        <label className="block  text-sm text-[purple] mb-2">
                                          Name* <br></br><div className="w-full h-0.5 bg-purple-600 my-2"></div>
                                        </label>
                                        </div><div>
                                        <label className="block text-sm  text-[#697484] mb-2">
                                          Email*
                                        </label>
                                        <div className="w-full h-0.5 bg-gray-200 my-1"></div>
                                      </div> <div>
                                        <label className="block text-sm text-[#697484]  mb-2">
                                          Location
                                        </label>
                                         <div className="w-full h-0.5 bg-gray-200 my-1"></div>
                                      </div>
                                       <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <label className="block  text-[#697484] text-sm   mb-2">
                                            Budget*
                                          </label>
                                           <div className="w-full h-0.5 bg-gray-200 my-1"></div>
                                        </div>
                                        <div>
                                          <label className="block   text-sm text-[#697484] mb-2">
                                            Subject*
                                          </label>
                                           <div className="w-full h-0.5 bg-gray-200 my-1"></div>
                                        </div>
                                      </div>
                                      <div>
                                        <label className="block text-[#697484] text-sm   mb-2">
                                          Message*
                                        </label>
                                        <div className="w-full h-0.5 bg-gray-200 my-1"></div>
                                      </div>
                                       <br></br>
                                      <button
                                        onClick={handleSubmit}
                                        className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2" >
                                        Submit
                                        <Send className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                </div></div></div>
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
                    
                    
                    
                    
                    
                    
                    
);
}