import { useEffect, useState } from 'react';

function Element() {
    const [scrol, setScrol] = useState(false);

    useEffect(() => {
        let timeout;
        const handel = () => {
            setScrol(true);
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                setScrol(false);
            }, 150);
        };

        window.addEventListener('scroll', handel);
        return () => {
            window.removeEventListener('scroll', handel);
            clearTimeout(timeout);
        };
    }, []);

    const text = "HISTORIA MAGISTRA VITAE";
    const letters = text.split("");

    return (
        <div className='relative w-full bg-white h-[100px] flex items-center overflow-hidden border-y border-slate-100'>
            <div
                className='flex gap-4 animate-[spinM_20s_linear_infinite] whitespace-nowrap px-4'
                style={{
                    animationPlayState: scrol ? 'paused' : 'running'
                }}
            >
                {letters.map((char, index) => (
                    char === " " ? (
                        <div key={index} className="w-10"></div>
                    ) : (
                        <div
                            key={index}
                            className='bg-[#2565eb] min-w-[50px] h-[60px] flex items-center justify-center rounded-xl text-white font-black text-2xl shadow-lg shadow-blue-200/50 transform hover:scale-110 transition-transform cursor-default'
                        >
                            {char}
                        </div>
                    )
                ))}

                <div className="w-20"></div>

                {letters.map((char, index) => (
                    char === " " ? (
                        <div key={`dup-${index}`} className="w-10"></div>
                    ) : (
                        <div
                            key={`dup-${index}`}
                            className='bg-[#2565eb] min-w-[50px] h-[60px] flex items-center justify-center rounded-xl text-white font-black text-2xl shadow-lg shadow-blue-200/50'
                        >
                            {char}
                        </div>
                    )
                ))}
            </div>
        </div>
    );
}

export default Element;