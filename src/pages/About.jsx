import '../App.css';
import istana from  '../assets/img/istana.jpg'
import { useState,useEffect,useRef } from 'react';
function About() {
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
        <>
            <section className='relative min-h-screen bg-slate-50 mt-[700px] rounded-t-[30px] gap-10 flex  items-center justify-around p-5'
            id='about'
            ref={devRef}
            >
                <article className='bg-white w-[600px] h-[350px]'>
                    <div className='inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-bold mb-4 uppercase tracking-widest'>introduction</div>
                    <h1 className={`text-4xl md:text-5xl font-black text-slate-800 leading-tight mb-6 ${pos ? 'transform translatex-x-[-4rem]' : 'transform translatex-x-[0]'}transtion-transform duration-1200`}>Misi Melestarikan
                        <br></br><span className='text-blue-600'>Narasi Masa Lalu.</span></h1>
                    <p class="text-slate-500 text-lg leading-relaxed">Bogor bukan sekadar kota hujan. Ia adalah pusat
                        spiritual Kerajaan Pajajaran dan tempat peristirahatan paling tenang bagi para penguasa masa
                        kolonial. Website ini hadir untuk mendokumentasikan setiap peninggalan agar tak lekang oleh waktu.
                    </p>
                </article>
                <article className={`bg-white w-[600px] h-[350px] ${pos ? 'transform translate-y-[-4rem]' : 'transform translate-y-[0]'} transition-transform duration-1200`}>
                    <img src={istana} alt="foto istana" className='w-[500px] h-[300px] rounded-[15px] hover:scale-[1.02999] transition-ease-in-out duration-1000 shadow-lg' />
                </article>
            </section>
        </>
    )
}

export default About;