import '../App.css'
import mapold from '../assets/img/mapold.jpg'
import { useEffect, useRef, useState } from 'react';
function Map(){
    const thenRef = useRef(null);
    const [pos, setPos] = useState(false)

    useEffect(() => {
        const han = () => {
            const gan = thenRef.current.getBoundingClientRect();
            if (gan.top < window.innerHeight / 2 && gan.bottom >= window.innerHeight / 2) {
                setPos(true);
            } else {
                setPos(false);
            }
        }
        window.addEventListener('scroll', han)
        han()

        return () => {
            window.removeEventListener('scroll', han)
        }

    }, [])
    return(
        <section className='relative min-h-screen bg-white flex flex-col justify-center p-4 items-center'
            ref={thenRef}
            >
            <div className="text-center">
                <h1 className="text-[4rem] font-bold leading-none text-[#1f1f1f]">
                    Peta Kota <span className='text-[#2565eb]'>Bogor</span>
                </h1>
                <p className="text-gray-500 text-lg mt-2">
                    Perbandingan Bogor pada masa kolonial Belanda dan kondisi saat ini
                </p>
            </div>
            <article className='bg-[#2565eb] rounded-[25px] min-h-[350px] w-[900px] my-8 flex items-center justify-between p-6 shadow-2xl gap-5'>

                <div className='relative w-[400px] h-full'>
                    <p className='absolute top-3 left-3 bg-black/70 text-white px-4 py-1 rounded-full text-[13px] z-10'>
                        Peta Lama Bogor
                    </p>

                    <img
                        src={mapold}
                        alt="map lama"
                        className={`w-full h-[300px] object-cover rounded-[15px] border-2 border-white ${pos ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'} transition-all duration-1300`}
                    />
                </div>

                <div className={`flex items-center justify-center text-white text-[40px] font-bold ${pos ? 'opacity-100 rotate-0' : 'opacity-0 rotate-360'} transition-all duration-1300`}>
                    →
                </div>

                <div className='relative w-[400px] h-full'>
                    <p className='absolute top-3 left-3 bg-white text-[#2565eb] px-4 py-1 rounded-full text-[13px] font-semibold z-10'>
                        Kota Bogor Sekarang
                    </p>

                    <iframe
                        className={`rounded-[15px] border-2 border-white ${pos ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-40px]'} transition-all duration-1300`}
                        src="https://www.google.com/maps?q=Kota+Bogor&output=embed"
                        width="100%"
                        height="300px"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </article>
            <article className='bg-white rounded-[20px] h-[250px] w-full py-1 flex items-center gap-5 justify-around flex-wrap'>
                <div className={`bg-[#2565eb] h-[180px] w-[300px] rounded-[15px] shadow-lg p-5 text-white flex flex-col justify-center ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-1300`}>
                    <h2 className='text-[24px] font-bold mb-2'>Buitenzorg</h2>
                    <p className='text-[14px] leading-relaxed'>
                        Pada masa kolonial Belanda, Kota Bogor dikenal dengan nama Buitenzorg yang berarti “tanpa kekhawatiran”.
                    </p>
                </div>

                <div className={`bg-[#2565eb] h-[180px] w-[300px] rounded-[15px] shadow-lg p-5 text-white flex flex-col justify-center ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-1700`}>
                    <h2 className='text-[24px] font-bold mb-2'>Pusat Pemerintahan</h2>
                    <p className='text-[14px] leading-relaxed'>
                        Bogor menjadi tempat penting bagi Belanda karena dijadikan pusat peristirahatan dan pemerintahan kolonial.
                    </p>
                </div>

                <div className={`bg-[#2565eb] h-[180px] w-[300px] rounded-[15px] shadow-lg p-5 text-white flex flex-col justify-center ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-2000`}>
                    <h2 className='text-[24px] font-bold mb-2'>Bangunan Bersejarah</h2>
                    <p className='text-[14px] leading-relaxed'>
                        Beberapa bangunan peninggalan Belanda yang masih ada sampai sekarang adalah Istana Bogor, Stasiun Bogor, dan Kebun Raya.
                    </p>
                </div>

                <div className={`bg-[#2565eb] h-[180px] w-[300px] rounded-[15px] shadow-lg p-5 text-white flex flex-col justify-center ${pos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} transition-all duration-3000`}>
                    <h2 className='text-[24px] font-bold mb-2'>Perkembangan Kota</h2>
                    <p className='text-[14px] leading-relaxed'>
                        Dari kota kecil pada masa kolonial, Bogor berkembang menjadi salah satu kota penting di Jawa Barat hingga saat ini.
                    </p>
                </div>
            </article>
        </section>
    )
}

export default Map;