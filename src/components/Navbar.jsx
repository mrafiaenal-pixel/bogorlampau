import '../App.css';
import { useEffect, useState } from 'react';

function Navbar() {
    const [scroll, setScroll] = useState(0);
    const [open, setOpen] = useState(true);

    useEffect(() => {
        const handle = () => {
            setScroll(window.scrollY);

            if (window.scrollY > 300) {
                console.log('sudah melewati');
            }
        };

        window.addEventListener('scroll', handle);

        return () => {
            window.removeEventListener('scroll', handle);
        };
    }, []);

    return (
        <header className='h-[80px] flex w-full px-[50px] py-[5px] items-center justify-center bg-[#0f172a]'>
            <nav
                className='flex justify-between w-[85%] bg-white h-[60px] items-center rounded-[50px] px-[20px] shadow-lg fixed z-[9999] transition-all duration-1200 ease-in-out'
                style={{
                    width: scroll > 700 ? '67%' : '45%',
                    marginTop: scroll > 700 ? '7px' : '40px',
                    boxShadow:
                        scroll > 700
                            ? '1px 25px 30px -10px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.2)'
                            : '0 35px 60px -15px rgba(37, 101, 235, 0.3)'
                }}
            >
                <div className="text-[20px] font-bold text-[#2565eb]">
                    Rafi
                </div>

                {open && (
                    <ul className='flex gap-[35px] rounded-[50px] bg-gray-600 p-[10px] py-[10px]'
                    >
                        <li><a href="#" className='text-white'>Home</a></li>
                        <li><a href="#about" className='text-white'>About Us</a></li>
                        <li><a href="#timeline" className='text-white'>Timeline</a></li>
                        <li><a href="#motto" className='text-white'>Motto</a></li>
                        <li><a href="#dev" className='text-white'>Dev</a></li>
                    </ul>
                )}

                <div
                    onClick={() => setOpen(!open)}
                    className="w-[40px] h-[40px] rounded-full bg-[#2565eb] text-white flex items-center justify-center text-[18px] font-bold cursor-pointer hover:rotate-90 transition-all duration-300"
                    style={{
                        animation: scroll > 700 ? 'yg 1.2s linear' : 'none'
                    }}
                >
                    {open ? '✕' : '☰'}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;