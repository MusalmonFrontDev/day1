import React, { useState } from 'react';

const PricingPage = () => {
  const [openIndex, setOpenIndex] = useState(3);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const accordionData = [
    "Lorem ipsum dolor sit amet",
    "Consectetur adipiscing elit, sed do",
    "Eiusmod tempos Lorem ipsum",
    "Lorem ipsum dolor sit amet",
    "Lorem ipsum dolor sit amet",
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-[#1A1A1A] py-16">
      
      <div className="w-full px-4 md:px-10 text-center mb-24">
        <h2 className="text-[#51BDBF] text-4xl font-black mb-16 uppercase tracking-tight">Affordable pricing</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end w-full">
          
          <div className="bg-white p-8 rounded-xl border border-gray-100 flex flex-col items-center w-full h-full justify-between">
            <div className="w-full">
              <span className="text-[#51BDBF] font-semibold mb-4 text-sm block">Like a pussy</span>
              <div className="flex justify-center items-baseline mb-8">
                <span className="text-4xl font-black">Free</span>
                <span className="text-gray-400 text-xs ml-2 font-bold">/ FOREVER</span>
              </div>
              <ul className="text-left space-y-4 mb-10 text-sm font-medium">
                <li className="flex items-center gap-3"><CheckIcon /> Components-driven system</li>
                <li className="flex items-center gap-3"><CheckIcon /> Sales-boosting landing pages</li>
                <li className="flex items-center gap-3"><CheckIcon /> Awesome Feather icons pack</li>
              </ul>
            </div>
            <button className="w-full py-3 border-2 border-gray-100 text-[#51BDBF] rounded-lg font-bold hover:bg-gray-50 transition">
              Try for free
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-50 flex flex-col items-center relative transform scale-100 md:scale-105 z-10 w-full">
            <div className="absolute -top-4 right-8 bg-white border border-purple-200 text-purple-400 text-[10px] font-black px-3 py-1 rounded-full shadow-sm">
              BEST!
            </div>
            <div className="flex items-center gap-2 mb-4">
               <UserIcon />
               <span className="text-[#51BDBF] font-semibold text-sm">Individual</span>
            </div>
            <div className="flex items-baseline mb-8">
              <span className="text-4xl font-black">$24</span>
              <span className="text-gray-400 text-xs ml-2 font-bold">/ MONTH</span>
            </div>
            <ul className="text-left w-full space-y-4 mb-10 text-sm font-medium">
              <li className="flex items-center gap-3"><CheckIcon gold /> Components-driven system</li>
              <li className="flex items-center gap-3"><CheckIcon gold /> Sales-boosting landing pages</li>
              <li className="flex items-center gap-3"><CheckIcon gold /> Awesome Feather icons pack</li>
              <li className="flex items-center gap-3"><CheckIcon gold /> Themed into 3 different styles</li>
              <li className="flex items-center gap-3"><CheckIcon gold /> Will help to learn Figma</li>
            </ul>
            <button className="w-full py-4 bg-[#51BDBF] text-white rounded-lg font-bold shadow-lg hover:bg-[#45a8aa] transition">
              Regular license
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl border border-gray-100 flex flex-col items-center w-full h-full justify-between">
            <div className="w-full">
                <div className="flex justify-center items-center gap-2 mb-4">
                <UsersIcon />
                <span className="text-[#51BDBF] font-semibold text-sm">Corporate</span>
                </div>
                <div className="flex justify-center items-baseline mb-8">
                <span className="text-4xl font-black">$12</span>
                <span className="text-gray-400 text-xs ml-2 font-bold">/ EDITOR</span>
                </div>
                <ul className="text-left space-y-4 mb-10 text-sm font-medium">
                <li className="flex items-center gap-3"><CheckIcon green /> Components-driven system</li>
                <li className="flex items-center gap-3"><CheckIcon green /> Sales-boosting landing pages</li>
                <li className="flex items-center gap-3"><CheckIcon green /> Awesome Feather icons pack</li>
                <li className="flex items-center gap-3"><CheckIcon green /> Themed into 3 different styles</li>
                </ul>
            </div>
            <button className="w-full py-3 border-2 border-gray-100 text-[#51BDBF] rounded-lg font-bold hover:bg-gray-50 transition">
              Extended license
            </button>
          </div>
        </div>
      </div>

      <div className="w-full px-4 md:px-10 mb-24">
        <div className="w-full bg-[#24243e] rounded-[40px] p-12 md:p-24 text-center">
            <h2 className="text-white text-3xl md:text-5xl font-bold mb-6">Online coaching lessons for remote learning.</h2>
            <p className="text-gray-300 max-w-4xl mx-auto mb-10 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
            <button className="bg-[#51BDBF] text-white px-12 py-4 rounded-lg font-bold hover:bg-[#45a8aa] transition text-lg">
            Start learning now
            </button>
        </div>
      </div>

      <div className="w-full px-4 md:px-10 mb-24">
        <h2 className="text-center text-3xl font-bold mb-12 text-[#333]">Online coaching lessons for remote learning</h2>
        <div className="w-full border-t border-gray-100">
          {accordionData.map((item, index) => (
            <div key={index} className="border-b border-gray-100 w-full">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-[#B2F5EA]"></div>
                  <span className={`text-base font-medium ${openIndex === index ? 'text-gray-900' : 'text-gray-600'}`}>
                    {item}
                  </span>
                </div>
                <svg 
                  className={`w-6 h-6 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="pb-8 pl-10 pr-4 animate-fadeIn">
                  <p className="text-sm text-gray-500 leading-relaxed max-w-full">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full bg-[#f0f7ff] py-20 px-4 md:px-10">
        <div className="w-full mb-24 relative">
            <h2 className="text-3xl font-bold mb-12">What our students have to say</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-10 rounded-2xl shadow-sm text-center flex flex-col items-center w-full h-full">
                <div className="w-24 h-24 rounded-xl bg-gray-200 mb-6 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="Student" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-lg mb-4">Bulkin Simons</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmodadipiscing elit, sed do eiusmod
                </p>
                </div>
            ))}
            </div>
        </div>

        <div className="w-full bg-[#24243e] rounded-[40px] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between mb-24 gap-8">
            <h2 className="text-white text-3xl md:text-4xl font-bold">APP is available for free</h2>
            <div className="flex flex-wrap gap-6 justify-center">
            <button className="bg-[#1DA1F2] text-white px-10 py-4 rounded-xl flex items-center gap-4 font-bold text-lg hover:opacity-90 transition">
               Android APP
            </button>
            <button className="bg-[#51BDBF] text-white px-10 py-4 rounded-xl flex items-center gap-4 font-bold text-lg hover:opacity-90 transition">
                 IOS APP
            </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full">
            <div className="bg-white p-8 rounded-[40px] shadow-xl flex flex-col h-full w-full">
                <div className="rounded-3xl overflow-hidden mb-8 aspect-video bg-gray-100">
                    <img src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&q=80&w=1200" alt="Teacher" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-6">Become a Teacher</h3>
                <p className="text-base text-gray-400 mb-10 leading-relaxed flex-grow">
                    Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
                </p>
                <div className="flex justify-end">
                    <button className="bg-[#51BDBF] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#45a8aa] transition">
                    Apply a Teacher
                    </button>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-xl flex flex-col h-full w-full">
                <div className="rounded-3xl overflow-hidden mb-8 aspect-video bg-gray-100">
                    <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200" alt="Coursector" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-6">Become a Coursector</h3>
                <p className="text-base text-gray-400 mb-10 leading-relaxed flex-grow">
                    Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
                </p>
                <div className="flex justify-end">
                    <button className="bg-[#51BDBF] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#45a8aa] transition">
                    Apply a Coursector
                    </button>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

const CheckIcon = ({ gold, green }) => {
  let color = "bg-gray-200";
  if (gold) color = "bg-[#FFB800]";
  if (green) color = "bg-[#B2F5EA]";
  return (
    <div className={`${color} w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm`}>
      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
      </svg>
    </div>
  );
};

const UserIcon = () => (
  <svg className="w-6 h-6 text-[#51BDBF]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
);

const UsersIcon = () => (
  <svg className="w-6 h-6 text-[#51BDBF]" fill="currentColor" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
);

export default PricingPage;