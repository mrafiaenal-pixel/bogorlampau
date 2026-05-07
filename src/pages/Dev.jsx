import '../App.css'
import { useEffect, useRef, useState } from 'react';

function Dev() {
    const devRef = useRef(null);
    const [pos, setPos] = useState(false);

    useEffect(() => {
        const han = () => {
            const gan = devRef.current.getBoundingClientRect();

            if (gan.top < window.innerHeight / 2 && gan.bottom >= window.innerHeight / 2) {
                setPos(true);
            } else {
                setPos(false);
            }
        };

        window.addEventListener('scroll', han);
        han();

        return () => {
            window.removeEventListener('scroll', han);
        };
    }, []);

    return (
        <section
            className='relative min-h-screen bg-white flex justify-center items-center p-8 overflow-hidden'
            ref={devRef}
            id='dev'
        >
            <div className='max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>

                <div className='relative flex justify-center p-1'>
                    <div className={`bg-white absolute ${pos ? 'w-[500px] h-[400px]' : 'w-[100px] h-[100px]'} z-[1] rounded-[10px] border border-[#2565eb] transition-ease-in-out duration-1000`}></div>

                    <img
                        src='/dev.jpeg'
                        alt='Developer'
                        className={`relative z-[2] w-full max-w-md rounded-3xl shadow-[0_20px_60px_rgba(37,101,235,0.45)] object-cover border-4 border-white/20 hover:scale-105 transition-all duration-1000
                        ${pos ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}
                        `}
                    />

                    <div
                        className={`absolute bottom-[-1rem] left-[6rem] bg-white shadow-xl rounded-3xl px-6 py-4 border border-blue-100 z-20
                        ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                        transition-all duration-1100`}
                    >
                        <p className='text-sm text-gray-500'>Experience</p>
                        <h3 className='text-2xl font-bold text-[#2565eb]'>1+ Years</h3>
                    </div>
                </div>

                <div className='flex flex-col justify-between h-full space-y-8'>
                    <div>
                        <span
                            className={`inline-block px-4 py-2 rounded-full bg-[#2565eb]/10 text-[#2565eb] text-sm font-semibold mb-5 transition-all duration-700
                            ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
                            `}
                        >
                            Developer Profile
                        </span>

                        <h1
                            className={`text-5xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-1000
                            ${pos ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}
                            `}
                        >
                            Hi, I'm Muhamad <span className='text-[#2565eb]'>Rafi Aenal Yakin</span>
                        </h1>

                        <p
                            className={`text-gray-600 text-lg leading-relaxed transition-all duration-1000 delay-200
                            ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                            `}
                        >
                            I am a junior software developer focused on building this history web project.
                            I developed this website fully independently, from designing the interface to implementing the functionality.
                            I enjoy creating responsive, modern, and interactive web experiences using HTML and CSS.
                        </p>
                    </div>

                    <div
                        className={`flex gap-4 transition-all duration-1000 delay-300
                        ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                        `}
                    >
                        <button className='px-7 py-3 rounded-2xl bg-[#2565eb] text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300'>
                            Contact Me
                        </button>

                        <button className='px-7 py-3 rounded-2xl border-2 border-[#2565eb] text-[#2565eb] font-semibold hover:bg-[#2565eb] hover:text-white transition-all duration-300' >
                            View Portfolio
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Dev;