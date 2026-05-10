import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import GridViewIcon from '@mui/icons-material/GridView';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import 'swiper/css';
import 'swiper/css/pagination';
import gr from '../img/gr1.png';
import grs from '../img/grs.png';
import grs1 from '../img/grs1.png';
import grs2 from '../img/grs2.png';
import grs3 from '../img/grs3.png';

import man1 from '../img/man1.png';

const BlogPage = () => {
  return (
    <div className="bg-[#f2f8fc] min-h-screen p-6 md:p-12 font-sans text-[#2f327d]">
      
      <section className="flex flex-col md:flex-row items-center justify-between mb-16 gap-10">
        <div className="md:w-1/2 space-y-6">
          <p className="text-sm">By Themadbrains in <span className="text-[#3ed0d8] font-medium">inspiration</span></p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Why Swift UI Should Be on the Radar of Every Mobile Developer</h1>
          <p className="text-[#5b5d91] max-w-xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Lorem ipsum dolor sitamet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <button className="bg-[#3ed0d8] text-white font-bold py-3 px-8 rounded-full hover:bg-[#34b6be] transition">Start learning now</button>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="w-full h-[350px] md:h-[450px] overflow-hidden rounded-3xl shadow-lg">
            <img src={gr} alt="" className="w-full h-full object-cover bg-gray-200" />
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-extrabold mb-10 text-black">Reading blog list</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="relative group overflow-hidden rounded-2xl shadow-md h-64">
            <img src={grs} alt="" className="w-full h-full object-cover bg-gray-200" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl shadow-md h-64">
            <img src={grs1} alt="" className="w-full h-full object-cover bg-gray-200" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl shadow-md h-64">
            <img src={grs2} alt="" className="w-full h-full object-cover bg-gray-200" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-2xl shadow-md h-64">
            <img src={grs3} alt="" className="w-full h-full object-cover bg-gray-200" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-extrabold text-black">Related Blog</h2>
          <span className="text-[#3ed0d8] font-bold text-sm cursor-pointer hover:underline">See all</span>
        </div>
        
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="pb-14"
        >
          <SwiperSlide>
            <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col space-y-6 h-full">
              <div className="h-64 overflow-hidden rounded-2xl"><img src={man1} alt="" className="w-full h-full object-cover bg-gray-200" /></div>
              <h3 className="text-xl font-extrabold leading-snug text-black">Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution</h3>
              <div className="flex items-center space-x-3"><img src="" alt="" className="w-12 h-12 rounded-full bg-gray-300" /><span className="text-sm font-semibold">Lina</span></div>
              <p className="text-[#5b5d91] text-sm leading-relaxed">Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
              <div className="flex items-center justify-between text-xs text-[#8183ac] pt-4 border-t border-gray-100"><span className="underline font-medium cursor-pointer">Read more</span><div className="flex items-center space-x-1"><span>251,232</span></div></div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col space-y-6 h-full">
              <div className="h-64 overflow-hidden rounded-2xl"><img src={gr} alt="" className="w-full h-full object-cover bg-gray-200" /></div>
              <h3 className="text-xl font-extrabold leading-snug text-black">Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution</h3>
              <div className="flex items-center space-x-3"><img src="" alt="" className="w-12 h-12 rounded-full bg-gray-300" /><span className="text-sm font-semibold">Lina</span></div>
              <p className="text-[#5b5d91] text-sm leading-relaxed">Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
              <div className="flex items-center justify-between text-xs text-[#8183ac] pt-4 border-t border-gray-100"><span className="underline font-medium cursor-pointer">Read more</span><div className="flex items-center space-x-1"><span>251,232</span></div></div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col space-y-6 h-full">
              <div className="h-64 overflow-hidden rounded-2xl"><img src={man1} alt="" className="w-full h-full object-cover bg-gray-200" /></div>
              <h3 className="text-xl font-extrabold leading-snug text-black">Modern UI Trends in 2026 for Web Development</h3>
              <div className="flex items-center space-x-3"><img src="" alt="" className="w-12 h-12 rounded-full bg-gray-300" /><span className="text-sm font-semibold">Alex</span></div>
              <p className="text-[#5b5d91] text-sm leading-relaxed">Exploring the latest design systems and how they impact user experience in modern applications...</p>
              <div className="flex items-center justify-between text-xs text-[#8183ac] pt-4 border-t border-gray-100"><span className="underline font-medium cursor-pointer">Read more</span><div className="flex items-center space-x-1"><span>124,500</span></div></div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col space-y-6 h-full">
              <div className="h-64 overflow-hidden rounded-2xl"><img src={grs3} alt="" className="w-full h-full object-cover bg-gray-200" /></div>
              <h3 className="text-xl font-extrabold leading-snug text-black">Mastering Tailwind CSS for Scalable Projects</h3>
              <div className="flex items-center space-x-3"><img src="" alt="" className="w-12 h-12 rounded-full bg-gray-300" /><span className="text-sm font-semibold">John</span></div>
              <p className="text-[#5b5d91] text-sm leading-relaxed">How to organize your utility classes and build a consistent design language across your team...</p>
              <div className="flex items-center justify-between text-xs text-[#8183ac] pt-4 border-t border-gray-100"><span className="underline font-medium cursor-pointer">Read more</span><div className="flex items-center space-x-1"><span>98,210</span></div></div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .swiper-pagination-bullet-active { background: #3ed0d8 !important; }
        .swiper-pagination { bottom: 0 !important; }
      `}} />

      <section className="bg-white py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold text-black">Marketing Articles</h2>
          <span className="text-[#49BBBD] font-bold text-sm cursor-pointer hover:underline">See all</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-5 shadow-[0_10px_50px_rgba(0,0,0,0.08)] flex flex-col">
            <div className="h-52 w-full overflow-hidden rounded-2xl mb-5">
              <img src={grs} alt="" className="w-full h-full object-cover bg-gray-200" />
            </div>
            <div className="flex items-center justify-between text-gray-400 mb-4">
              <div className="flex items-center space-x-2">
                <GridViewIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">Design</span>
              </div>
              <div className="flex items-center space-x-2">
                <AccessTimeIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">3 Month</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#2F327D] leading-tight mb-4">AWS Certified solutions Architect</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow text-justify">Lorem ipsum dolor sit amet, consectetur adipising elit, sed do eiusmod tempor</p>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <img src={grs2} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-[#2F327D]">Lina</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-gray-400 line-through text-sm">$100</span>
                <span className="text-[#49BBBD] font-black text-xl">$80</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-[0_10px_50px_rgba(0,0,0,0.08)] flex flex-col">
            <div className="h-52 w-full overflow-hidden rounded-2xl mb-5">
              <img src={grs3} alt="" className="w-full h-full object-cover bg-gray-200" />
            </div>
            <div className="flex items-center justify-between text-gray-400 mb-4">
              <div className="flex items-center space-x-2">
                <GridViewIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">Design</span>
              </div>
              <div className="flex items-center space-x-2">
                <AccessTimeIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">3 Month</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#2F327D] leading-tight mb-4">AWS Certified solutions Architect</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow text-justify">Lorem ipsum dolor sit amet, consectetur adipising elit, sed do eiusmod tempor</p>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <img src={grs1} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-[#2F327D]">Lina</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-gray-400 line-through text-sm">$100</span>
                <span className="text-[#49BBBD] font-black text-xl">$80</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-[0_10px_50px_rgba(0,0,0,0.08)] flex flex-col">
            <div className="h-52 w-full overflow-hidden rounded-2xl mb-5">
              <img src={grs2} alt="" className="w-full h-full object-cover bg-gray-200" />
            </div>
            <div className="flex items-center justify-between text-gray-400 mb-4">
              <div className="flex items-center space-x-2">
                <GridViewIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">Design</span>
              </div>
              <div className="flex items-center space-x-2">
                <AccessTimeIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">3 Month</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#2F327D] leading-tight mb-4">AWS Certified solutions Architect</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow text-justify">Lorem ipsum dolor sit amet, consectetur adipising elit, sed do eiusmod tempor</p>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <img src={grs1} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-[#2F327D]">Lina</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-gray-400 line-through text-sm">$100</span>
                <span className="text-[#49BBBD] font-black text-xl">$80</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-[0_10px_50px_rgba(0,0,0,0.08)] flex flex-col">
            <div className="h-52 w-full overflow-hidden rounded-2xl mb-5">
              <img src={grs1} alt="" className="w-full h-full object-cover bg-gray-200" />
            </div>
            <div className="flex items-center justify-between text-gray-400 mb-4">
              <div className="flex items-center space-x-2">
                <GridViewIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">Design</span>
              </div>
              <div className="flex items-center space-x-2">
                <AccessTimeIcon sx={{ fontSize: 18 }} />
                <span className="text-sm font-medium">3 Month</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-[#2F327D] leading-tight mb-4">AWS Certified solutions Architect</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow text-justify">Lorem ipsum dolor sit amet, consectetur adipising elit, sed do eiusmod tempor</p>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <img src={grs1} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-[#2F327D]">Lina</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-gray-400 line-through text-sm">$100</span>
                <span className="text-[#49BBBD] font-black text-xl">$80</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default BlogPage;