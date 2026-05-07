import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../App.css';

function Motto() {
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
    const words = [
        { text: 'Di Nu Kiwari Ngancik Nu', active: 'translate-y-[-100px]' },
        { text: 'Bihari,', active: 'translate-x-[-100px]' },
        { text: 'Seja Ayeuna', active: 'translate-x-[200px]' },
        { text: 'Sampeureun Jaga', active: 'translate-y-[100px]' },
    ];

    return (
        <div className="relative min-h-[100vh] bg-white"
        id='motto'
            ref={thenRef}>
            <section
                className='sticky top-0 min-h-screen bg-white flex items-center justify-center overflow-hidden'
            >
                <h1
                    className='text-6xl md:text-8xl font-black text-center w-[1200px]'
                >
                    {words.map((item, index) => (
                        <span
                            key={index}
                            className={`inline-block transition-ease-in-out duration-1000 ${pos ? 'translate-x-0 translate-y-0' : item.active
                                }`}
                        >
                            {item.text}{' '}
                        </span>
                    ))}
                </h1>
            </section>
        </div>
    );
}

export default Motto;