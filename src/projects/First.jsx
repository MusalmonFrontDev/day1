import React from 'react';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DescriptionIcon from '@mui/icons-material/Description';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import GroupsIcon from '@mui/icons-material/Groups';
import imge from '../img/imge.png';
import GridViewIcon from '@mui/icons-material/GridView';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import imge1 from '../img/imge1.png';
import imge2 from '../img/imge2.png';
import imge3 from '../img/imge3.png';
import fot1 from '../img/fot1.png';
import fot2 from '../img/fot2.png';
import fot3 from '../img/fot3.png';
import fot4 from '../img/fot4.png';
import fot5 from '../img/fot5.png';

import gr2 from '../img/gr2.png';
import gr from '../img/gr.png';
import gr1 from '../img/gr1.png';
const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      <section className="bg-[#49BBBD] px-6 md:px-20 pt-10 pb-20 md:pb-32 flex flex-col md:flex-row items-center justify-between rounded-b-[50px] md:rounded-b-[150%]">
        <div className="max-w-[600px] text-center md:text-left">
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
            <span className="text-[#F48C06]">Studying</span> Online is now much easier
          </h1>
          <p className="text-white text-lg md:text-xl mt-6 md:mt-8 leading-relaxed">
            TOTC is an interesting platform that will teach you in more an interactive way
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mt-10">
            <button className="w-full md:w-auto bg-[rgba(255,255,255,0.3)] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[rgba(255,255,255,0.4)] transition-all">
              Join for free
            </button>
            <div className="flex items-center gap-4 cursor-pointer group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#252641]">
                <PlayArrowIcon />
              </div>
              <span className="text-white text-lg font-medium">Watch how it works</span>
            </div>
          </div>
        </div>
        <div className="relative mt-12 md:mt-0">
          <img 
            src={imge}
            alt="Student" 
            className="w-full max-w-[300px] md:max-w-[500px] h-auto object-contain rounded-[50px] md:rounded-[100px]"
          />
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436]">Our Success</h2>
        <p className="text-gray-500 max-w-[700px] mx-auto mt-6 text-base md:text-lg">
          Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae sollicitudin at nec nam et pharetra gravida. Adipiscing a quis ultrices eu ornare tristique vel nisl orci.
        </p>
        <div className="grid grid-cols-2 md:flex md:justify-between gap-8 mt-16 md:mt-20">
          <div>
            <p className="text-4xl md:text-6xl text-[#49BBBD] font-light">15K+</p>
            <p className="text-sm md:text-xl text-[#2D3436] mt-2 uppercase tracking-wide">Students</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl text-[#49BBBD] font-light">75%</p>
            <p className="text-sm md:text-xl text-[#2D3436] mt-2 uppercase tracking-wide">Total success</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl text-[#49BBBD] font-light">35</p>
            <p className="text-sm md:text-xl text-[#2D3436] mt-2 uppercase tracking-wide">Main questions</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl text-[#49BBBD] font-light">26</p>
            <p className="text-sm md:text-xl text-[#2D3436] mt-2 uppercase tracking-wide">Chief experts</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-4xl md:text-6xl text-[#49BBBD] font-light">16</p>
            <p className="text-sm md:text-xl text-[#2D3436] mt-2 uppercase tracking-wide">Years of experience</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 md:px-20 bg-white">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F327D]">
            All-In-One <span className="text-[#00CBB8]">Cloud Software.</span>
          </h2>
          <p className="text-gray-400 mt-6 text-base md:text-lg max-w-[600px] mx-auto">
            TOTC is one powerful online software suite that combines all the tools needed to run a successful school or office.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-16 md:gap-12">
          <div className="relative w-full md:w-[380px] bg-white pt-16 pb-12 px-10 rounded-3xl shadow-[0_10px_60px_rgba(38,45,118,0.08)] text-center">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#5B72EE] rounded-2xl flex items-center justify-center text-white shadow-lg">
              <DescriptionIcon sx={{ fontSize: 40 }} />
            </div>
            <h3 className="text-[#2F327D] text-xl md:text-2xl font-bold mb-6">Online Billing, Invoicing, & Contracts</h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Simple and secure control of your organization's financial and legal transactions. Send customized invoices and contracts.
            </p>
          </div>
          <div className="relative w-full md:w-[380px] bg-white pt-16 pb-12 px-10 rounded-3xl shadow-[0_10px_60px_rgba(38,45,118,0.08)] text-center">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#00CBB8] rounded-2xl flex items-center justify-center text-white shadow-lg">
              <CalendarMonthIcon sx={{ fontSize: 40 }} />
            </div>
            <h3 className="text-[#2F327D] text-xl md:text-2xl font-bold mb-6">Easy Scheduling & Attendance Tracking</h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance.
            </p>
          </div>
          <div className="relative w-full md:w-[380px] bg-white pt-16 pb-12 px-10 rounded-3xl shadow-[0_10px_60px_rgba(38,45,118,0.08)] text-center">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#29B9E7] rounded-2xl flex items-center justify-center text-white shadow-lg">
              <GroupsIcon sx={{ fontSize: 40 }} />
            </div>
            <h3 className="text-[#2F327D] text-xl md:text-2xl font-bold mb-6">Customer Tracking</h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Automate and track emails to individuals or groups. Skilline's built-in system helps organize your organization.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full py-16 md:py-20 px-6 md:px-20 bg-white">
        <section className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F327D]">
            What is <span className="text-[#00CBB8]">TOTC?</span>
          </h2>
          <p className="text-gray-500 mt-6 md:mt-8 max-w-[800px] mx-auto text-base md:text-lg leading-relaxed">
            TOTC is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in one place.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-10 mt-12 md:mt-16">
            <div className="relative w-full md:w-[500px] h-[250px] md:h-[350px] rounded-3xl overflow-hidden group">
              <img src={imge1} alt="Instructors" className="w-full h-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
                <h3 className="text-white text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 md:mb-6">For Instructors</h3>
                <button className="border-2 border-white text-white px-6 md:px-8 py-2 md:py-3 rounded-full text-base md:text-lg hover:bg-white hover:text-black transition-all">
                  Start a class today
                </button>
              </div>
            </div>
            <div className="relative w-full md:w-[500px] h-[250px] md:h-[350px] rounded-3xl overflow-hidden group">
              <img src={imge2} alt="Students" className="w-full h-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
                <h3 className="text-white text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 md:mb-6">For Students</h3>
                <button className="bg-[#23BDEE] text-white px-6 md:px-8 py-2 md:py-3 rounded-full text-base md:text-lg hover:bg-[#1da8d6] transition-all">
                  Enter access code
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-between mt-20 md:mt-32 gap-12">
          <div className="max-w-[550px] relative text-center md:text-left">
            <div className="hidden md:block absolute -top-6 -left-6 w-12 h-12 bg-[#33EFA0] rounded-full opacity-80"></div>
            <h2 className="text-3xl md:text-[38px] font-bold text-[#2F327D] leading-tight">
              Everything you can do in a physical classroom, <span className="text-[#00CBB8]">you can do with TOTC</span>
            </h2>
            <p className="text-gray-400 mt-6 md:mt-8 text-base md:text-lg leading-relaxed">
              TOTC’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
            </p>
            <a href="#" className="inline-block mt-6 md:mt-8 text-gray-500 underline text-base md:text-lg hover:text-[#00CBB8]">Learn more</a>
          </div>
          <div className="relative w-full md:w-auto">
            <div className="hidden md:block absolute -top-4 -left-4 w-20 h-20 bg-[#23BDEE] rounded-xl z-0"></div>
            <div className="hidden md:block absolute -bottom-4 -right-4 w-32 h-32 bg-[#33EFA0] rounded-xl z-0"></div>
            <div className="relative z-10 w-full md:w-[600px] h-[250px] md:h-[380px] rounded-3xl overflow-hidden shadow-2xl">
              <img src={imge3} alt="Classroom" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center text-[#23BDEE] cursor-pointer hover:scale-110 transition-transform">
                  <PlayArrowIcon sx={{ fontSize: 40 }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="w-full py-16 md:py-20 px-6 md:px-20 bg-white font-sans">
        <div className="text-center mb-16 md:mb-28">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2F327D]">
            Our <span className="text-[#00CBB8]">Features</span>
          </h2>
          <p className="text-gray-400 mt-4 text-base md:text-lg">
            This very extraordinary feature, can make learning activities more efficient
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mb-24 md:mb-40 gap-10 md:gap-20">
          <div className="w-full md:w-1/2">
            <img 
              src={fot1}
              alt="User Interface" 
              className="w-full h-auto rounded-3xl shadow-lg" 
            />
          </div>
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl md:text-3xl font-bold text-[#2F327D] leading-tight mb-6 md:mb-8 text-center md:text-left">
              A <span className="text-[#00CBB8]">user interface</span> designed for the classroom
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 bg-white shadow-md rounded-lg text-[#2F327D] shrink-0">
                  <GridViewIcon />
                </div>
                <p className="text-gray-500 text-base md:text-lg">
                  Teachers don't get lost in the grid view and have a dedicated Podium space.
                </p>
              </div>
              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 bg-white shadow-md rounded-lg text-[#F48C06] shrink-0">
                  <PeopleIcon />
                </div>
                <p className="text-gray-500 text-base md:text-lg">
                  TA's and presenters can be moved to the front of the class.
                </p>
              </div>
              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 bg-white shadow-md rounded-lg text-[#00CBB8] shrink-0">
                  <AssessmentIcon />
                </div>
                <p className="text-gray-500 text-base md:text-lg">
                  Teachers can easily see all students and class data at one time.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row-reverse items-center justify-between mb-24 md:mb-40 gap-10 md:gap-20">
          <div className="w-full md:w-1/2">
            <img 
              src={fot2} 
              alt="Tools for Teachers" 
              className="w-full h-auto rounded-3xl shadow-md" 
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-[#2F327D] leading-tight mb-6">
              <span className="text-[#00CBB8]">Tools</span> For Teachers And Learners
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Class has a dynamic set of teaching tools built to be deployed and used during class. 
              Teachers can cast high-resolution all-in-one screens to students to complete and submit.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">
          <div className="w-full md:w-1/2">
            <img 
              src={fot3} 
              alt="Assessments" 
              className="w-full h-auto rounded-3xl shadow-md" 
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-[#2F327D] leading-tight mb-6">
              Assessments, <span className="text-[#00CBB8]">Quizzes</span>, Tests
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Easily track assignments, quizzes, and tests. Student results are automatically 
              entered in the online gradebook.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full space-y-20 md:space-y-32 py-16 md:py-20 px-6 md:px-20 bg-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="w-full md:max-w-[500px] text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2F327D] mb-6">
              Class Management <br />
              <span className="text-[#00CBB8]">Tools for Educators</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time.
            </p>
          </div>
          <div className="w-full md:flex-1 flex justify-center md:justify-end">
            <img src={fot4} alt="Gradebook" className="w-full max-w-[600px] h-auto rounded-3xl shadow-xl" />
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          <div className="w-full md:flex-1 flex justify-center md:justify-start">
            <img src={fot5} alt="Discussion" className="w-full max-w-[600px] h-auto rounded-3xl shadow-xl" />
          </div>
          <div className="w-full md:max-w-[500px] text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2F327D] mb-6">
              One-on-One <span className="text-[#00CBB8]">Discussions</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              Teachers and teacher assistants can talk with students privately without leaving the Zoom environment.
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-10 md:mt-20">
          <button className="w-full md:w-auto border border-[#00CBB8] text-[#00CBB8] px-10 py-4 rounded-full text-lg font-medium hover:bg-[#00CBB8] hover:text-white transition-all">
            See more features
          </button>
        </div>
      </div>

      <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-[#4A4A4A]">
        <div className="mb-8 md:mb-12 max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Explore Course</h1>
          <p className="text-gray-500">Ut sed eros finibus, placerat orci id, dapibus.</p>
        </div>

        <div className="max-w-7xl bg-[#EBF5FF] mx-auto space-y-12 md:space-y-16 p-4 md:p-10 rounded-3xl">
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="flex items-center gap-2 text-lg md:text-xl font-bold">
                <span className="p-1 bg-gray-200 rounded-full text-xs">!</span> Lorem Ipsum
              </h2>
              <button className="text-cyan-500 font-semibold flex items-center gap-1 hover:underline text-sm md:text-base">
                SEE ALL <span className="text-lg">→</span>
              </button>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-6 overflow-hidden">
              <div className="flex gap-2 md:gap-3 overflow-x-auto pb-4 w-full lg:w-auto no-scrollbar">
                {['bg-orange-500', 'bg-red-400', 'bg-amber-800', 'bg-yellow-400', 'bg-purple-400', 'bg-sky-500', 'bg-emerald-400'].map((color, i) => (
                  <div key={i} className={`min-w-[40px] md:w-12 h-32 md:h-48 ${color} rounded-2xl transform -skew-x-[12deg] flex items-end justify-center pb-4 md:pb-6 border-2 md:border-4 border-white shadow-sm shrink-0`}>
                    <span className="text-white text-[8px] md:text-xs font-bold rotate-90 whitespace-nowrap mb-4 md:mb-8 uppercase">Course Label</span>
                  </div>
                ))}
              </div>
              <div className="w-full flex-1 bg-white rounded-3xl p-4 md:p-6 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 md:gap-6 items-center">
                <div className="w-full md:w-40 h-40 rounded-2xl overflow-hidden shrink-0">
                  <img src={imge1} alt="Course" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg md:text-xl font-bold mb-2">Integer id Orc Sed Ante Tincidunt</h3>
                  <p className="text-gray-400 text-xs md:text-sm mb-4 line-clamp-2">Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <div className="flex justify-center md:justify-start text-yellow-400 text-sm">★★★★★</div>
                      <span className="font-bold text-lg md:text-xl">$ 450</span>
                    </div>
                    <button className="w-full md:w-auto px-8 py-2 border-2 border-cyan-400 text-cyan-500 rounded-xl font-bold hover:bg-cyan-50 transition-colors">EXPLORE</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="flex items-center gap-2 text-lg md:text-xl font-bold">
                <span className="p-1 bg-gray-200 rounded-full text-xs">!</span> Quisque a Consequat
              </h2>
              <button className="text-cyan-500 font-semibold flex items-center gap-1 hover:underline text-sm md:text-base">
                SEE ALL <span className="text-lg">→</span>
              </button>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="flex gap-3 overflow-x-auto w-full lg:w-auto pb-4 no-scrollbar">
                {['bg-orange-500', 'bg-red-400', 'bg-amber-800', 'bg-yellow-400'].map((color, i) => (
                  <div key={i} className={`min-w-[40px] w-12 h-32 md:h-48 ${color} rounded-2xl transform -skew-x-[12deg] flex items-end justify-center pb-4 md:pb-6 border-2 md:border-4 border-white shadow-sm shrink-0`}>
                    <span className="text-white text-[8px] md:text-xs font-bold rotate-90 whitespace-nowrap mb-4 md:mb-8 uppercase">Course Label</span>
                  </div>
                ))}
              </div>
              <div className="w-full flex-1 bg-white rounded-3xl p-4 md:p-6 shadow-xl border-2 border-pink-200 flex flex-col md:flex-row gap-4 md:gap-6 items-center">
                <div className="w-full md:w-40 h-48 rounded-2xl overflow-hidden shrink-0 relative">
                  <img src={imge1} alt="Course" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white text-[10px] text-center">
                    <p className="font-bold uppercase">Lorem Ipsum</p>
                    <p className="opacity-70">Lorem ipsum dolor sit amet</p>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg md:text-xl font-bold mb-2">Integer id Orc Sed Ante Tincidunt</h3>
                  <p className="text-gray-400 text-xs md:text-sm mb-4">Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <div className="flex justify-center md:justify-start text-yellow-400 text-sm">★★★★★</div>
                      <span className="font-bold text-lg">$ 450</span>
                    </div>
                    <button className="w-full md:w-auto px-8 py-2 border-2 border-cyan-400 text-cyan-500 rounded-xl font-bold hover:bg-cyan-50 transition-colors">EXPLORE</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="flex items-center gap-2 text-lg md:text-xl font-bold">
                <span className="p-1 bg-gray-200 rounded-full text-xs">!</span> Aenean Facilisis
              </h2>
              <button className="text-cyan-500 font-semibold flex items-center gap-1 hover:underline text-sm md:text-base">
                SEE ALL <span className="text-lg">→</span>
              </button>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="w-full lg:w-auto overflow-x-auto flex gap-3 pb-4 no-scrollbar">
                 <div className="min-w-[40px] w-12 h-32 md:h-48 bg-orange-500 rounded-2xl transform -skew-x-[12deg] flex items-end justify-center pb-4 md:pb-6 border-2 md:border-4 border-white shadow-sm shrink-0">
                    <span className="text-white text-[8px] md:text-xs font-bold rotate-90 whitespace-nowrap mb-4 md:mb-8 uppercase">Course Label</span>
                 </div>
              </div>
              <div className="w-full flex-1 bg-white rounded-3xl p-4 md:p-6 shadow-xl border-2 border-cyan-200 flex flex-col md:flex-row gap-4 md:gap-6 items-center">
                <div className="w-full md:w-44 h-44 rounded-2xl overflow-hidden shrink-0 relative bg-cyan-600">
                   <img src={imge1} alt="Course" className="w-full h-full object-cover mix-blend-overlay" />
                   <div className="absolute bottom-4 left-4 text-white text-left">
                      <p className="font-bold text-base md:text-lg leading-tight uppercase">Lorem Ipsum</p>
                      <p className="text-[10px] opacity-80">Lorem ipsum dolor sit amet</p>
                   </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg md:text-xl font-bold mb-2">Integer id Orc Sed Ante Tincidunt</h3>
                  <p className="text-gray-400 text-xs md:text-sm mb-4">Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <div className="flex justify-center md:justify-start text-yellow-400 text-sm">★★★★★</div>
                      <span className="font-bold text-lg">$ 450</span>
                    </div>
                    <button className="w-full md:w-auto px-8 py-2 border-2 border-cyan-400 text-cyan-500 rounded-xl font-bold hover:bg-cyan-50 transition-colors">EXPLORE</button>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex gap-3">
                {['bg-red-400', 'bg-amber-800', 'bg-yellow-400', 'bg-teal-700', 'bg-cyan-500', 'bg-emerald-400'].map((color, i) => (
                  <div key={i} className={`w-12 h-48 ${color} rounded-2xl transform -skew-x-[12deg] flex items-end justify-center pb-6 border-4 border-white shadow-sm`}>
                    <span className="text-white text-xs font-bold rotate-90 whitespace-nowrap mb-8 uppercase">Course Label</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="w-full bg-white font-sans text-[#2F327D]">
  <section className="px-6 md:px-20 py-20 flex flex-col lg:flex-row items-center justify-between gap-16">
    <div className="max-w-[550px] text-center lg:text-left">
      <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
        <div className="w-12 h-[1px] bg-[#2F327D]"></div>
        <span className="text-sm tracking-[0.2em] uppercase text-[#5B5B5B]">Testimonial</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold mb-8">What They Say?</h2>
      <div className="space-y-6 text-[#696984] text-lg leading-relaxed">
        <p>TOTC has got more than 100k positive ratings from our users around the world.</p>
        <p>Some of the students and teachers were greatly helped by the Skilline.</p>
        <p>Are you too? Please give your assessment</p>
      </div>
      <div className="mt-10 flex justify-center lg:justify-start">
        <button className="flex items-center gap-4 px-8 py-4 border border-[#49BBBD] rounded-full text-[#49BBBD] text-lg font-medium hover:bg-[#49BBBD] hover:text-white transition-all group">
          Write your assessment
          <div className="w-10 h-10 rounded-full border border-[#49BBBD] flex items-center justify-center group-hover:border-white">
            <span className="text-2xl">→</span>
          </div>
        </button>
      </div>
    </div>

    <div className="relative w-full max-w-[600px]">
      <div className="relative rounded-[40px] overflow-hidden">
        <img src={gr} alt="" className="w-full h-auto object-cover min-h-[400px] bg-slate-200" />
        <div className="absolute top-1/2 -right-6 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center cursor-pointer text-[#49BBBD]">
          <span className="text-xl font-bold">→</span>
        </div>
      </div>
      
      <div className="absolute -bottom-10 -left-6 md:left-10 bg-white p-8 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.1)] border-l-8 border-[#F48C06] max-w-[450px]">
        <p className="text-[#5F5F7E] leading-relaxed mb-6 border-l pl-4 italic">
          "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking."
        </p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-xl">Gloria Rose</span>
          <div className="text-right">
            <div className="flex text-[#F48C06] mb-1">★★★★★</div>
            <p className="text-xs text-[#808191]">12 reviews at Yelp</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="px-6 md:px-20 py-24">
    <div className="text-center mb-20">
      <h2 className="text-4xl font-bold mb-4">Latest News and Resources</h2>
      <p className="text-[#696984] text-lg">See the developments that have occurred to TOTC in the world</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="flex flex-col">
        <div className="rounded-[40px] overflow-hidden mb-8 shadow-lg">
          <img src={gr1} alt="" className="w-full h-[400px] object-cover bg-slate-200" />
        </div>
        <div className="space-y-4">
          <span className="inline-block px-6 py-2 bg-[#49BBBD] text-white rounded-full text-sm font-bold uppercase tracking-wider">News</span>
          <h3 className="text-2xl font-bold leading-tight hover:text-[#49BBBD] cursor-pointer transition-colors">
            Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution
          </h3>
          <p className="text-[#696984] leading-relaxed">
            Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
          </p>
          <a href="#" className="inline-block text-[#696984] underline font-medium hover:text-[#49BBBD]">Read more</a>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        {[
          { tag: "Press Release", color: "bg-[#49BBBD]", title: "Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand" },
          { tag: "News", color: "bg-[#49BBBD]", title: "Zoom's earliest investors are betting millions on a better Zoom for schools" },
          { tag: "News", color: "bg-[#49BBBD]", title: "Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms" }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col md:flex-row gap-6 group cursor-pointer">
            <div className="relative w-full md:w-[280px] h-[200px] shrink-0 rounded-3xl overflow-hidden shadow-md">
              <img src={gr2} alt="" className="w-full h-full object-cover bg-slate-200" />
              <div className={`absolute bottom-4 right-4 ${item.color} text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}>
                {item.tag}
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="text-xl font-bold leading-snug group-hover:text-[#49BBBD] transition-colors mb-4">
                {item.title}
              </h4>
              <p className="text-[#696984] text-sm line-clamp-3">
                Class Technologies Inc., the company that created Class, is scaling rapidly to meet the global demand for interactive learning...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
</div>
    </div>
  );
};

export default Home;