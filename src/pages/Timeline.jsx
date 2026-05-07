import { useEffect , useState,useRef } from 'react';
import '../App.css';
function Timeline(){
    const tref = useRef(null);
    const [pos, setPos] = useState(false)

    useEffect(() => {
        const han = () => {
            const gan = tref.current.getBoundingClientRect();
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
    const konten = [
        {
            year: "1482 M",
            title: "Prasasti Batutulis",
            desc: "Penobatan Sri Baduga Maharaja sebagai Raja Pajajaran.",
            side: "left"
        },
        {
            year: "1745 M",
            title: "Istana Bogor (Buitenzorg Palace)",
            desc: "Dibangun oleh Belanda sebagai tempat peristirahatan Gubernur Jenderal.",
            side: "right"
        },
        {
            year: "1817 M",
            title: "Kebun Raya Bogor",
            desc: "Didirikan oleh Caspar Georg Karl Reinwardt sebagai kebun botani kolonial.",
            side: "left"
        },
        {
            year: "1881 M",
            title: "Stasiun Bogor",
            desc: "Mulai beroperasi menghubungkan Bogor dengan Batavia (Jakarta).",
            side: "right"
        },
        {
            year: "Abad ke-19",
            title: "Gereja Zebaoth (Gereja Immanuel Bogor)",
            desc: "Gereja peninggalan kolonial Belanda dengan arsitektur Eropa klasik.",
            side: "left"
        },
        {
            year: "Abad ke-19",
            title: "Kawasan Suryakencana",
            desc: "Area perdagangan dan permukiman yang berkembang pada masa kolonial Belanda.",
            side: "right"
        },
        {
            year: "Abad ke-19",
            title: "Villa-villa Puncak",
            desc: "Tempat peristirahatan orang Belanda di daerah pegunungan Bogor.",
            side: "left"
        },
    ];
    return(
        <>
        <section className='relative w-[100%] h-[1000px] bg-white px-4 py-5 ' id='timeline'
        ref={tref}>
                <article className='relative bg-[#2565eb]   w-[100%] h-[1000px]  rounded-[45px] p-2 ' >

                    <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/20 -translate-x-1/2 z-10">
                    </div>
                    <div className={`absolute left-1/2 top-0 bg-white ${pos ? 'h-full' : 'h-[0]'} w-[2px] -translate-x-1/2 z-10 transition-all duration-3000`}></div>
                    

                    {konten.map((item, index) => (
                        <div key={index} className={`flex flex-col md:flex-row items-center w-full ${item.side === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                        >
                            
                            <div className={`w-full md:w-[45%] ${item.side === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                                <div className={`p-6  rounded-3xl  hover:bg-white/20 transition-all  ${pos ? 'active-glow' : ''}`}
                                style={{ animationDelay: `${index * 0.5}s` }}
                                >
                                    <h3 className="text-yellow-400 font-black text-2xl">{item.year}</h3>
                                    <h4 className="text-white text-xl font-bold mb-2">{item.title}</h4>
                                    <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>

                            <div className="hidden md:flex w-[10%] justify-center">
                                <div className={` ${pos ? 'w-6 h-6' : 'w-3 h-3'} bg-white rounded-full border-4 border-blue-600 shadow-lg transition-all duration-2000`}></div>
                            </div>

                            <div className="hidden md:block w-[45%]"></div>
                        </div>
                    ))}
                </article>
        </section>
        </>
    )
}

export default Timeline;