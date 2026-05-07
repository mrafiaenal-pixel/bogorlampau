import { useEffect, useState, useRef } from 'react';

function Home() {

    const [scroll, setScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
        const data = scroll > 170;
    return (
        <section className='fixed min-h-screen w-full bg-[#0f172a] overflow-hidden
        '>

            <article className='flex w-[90%] justify-between items-center mx-auto pt-[120px] mb-[50px] relative z-10'>

                <div className='ani px-4 py-2 bg-[#2d2f31] rounded-xl shadow-2xl font-semibold text-slate-300 border border-slate-700'>
                    🏛️ Heritage
                </div>

                <div className='flex flex-col items-center gap-6 text-center'>
                    <p className='text-[#2565eb] font-bold tracking-[3px] uppercase text-sm'>
                        menelusuri jejak di kota hujan
                    </p>

                    <h1 className='font-black text-[50px] md:text-[80px] text-white tracking-[-2px] leading-[1]'>
                        <span className={`text-[#2565eb] inline-block transition-ease-in-out duration-700 ${data ? 'translate-x-[-200px] translate-y-[-150px]' : 'translate-x-[0] translate-y-[0]'}`}>Jejak</span> <span className={`inline-block transition-ease-in-out duration-700 ${data ? 'translate-x-[200px] translate-y-[-150px]' : 'translate-x-[0] translate-y-[0]'}`}>Pajajaran</span> <br />
                        <span className={`text-slate-300 inline-block transition-ease-in-out duration-700 ${data ? ' translate-y-[100px]' : 'translate-x-[0] translate-y-[0]'}`}>di Kota Bogor</span>
                    </h1>

                    <p className={`w-[450px] text-slate-400 leading-relaxed text-lg inline-block inline-block transition-ease-in-out duration-700 ${data ? ' translate-y-[-200px] ' : 'translate-x-[0]'}`}>
                        Menghidupkan kembali narasi sang Prabu Siliwangi dan kejayaan Pakuan dalam balutan modernitas Kota Hujan.
                    </p>

                    <div className="mt-4 flex gap-4">
                        <button className="px-8 py-3 bg-[#2565eb] text-white font-bold rounded-full shadow-lg shadow-blue-900/20 hover:bg-blue-600 transition-all">
                            Mulai Jelajah
                        </button>
                    </div>
                </div>

                <div className='anim px-4 py-2 bg-[#2d2f31] rounded-xl shadow-2xl font-semibold text-slate-300 border border-slate-700'>
                    📜 History
                </div>

            </article>

        </section>
    );
}

export default Home;