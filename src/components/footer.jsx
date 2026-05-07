import React from 'react';

function Footer() {
    return (
        <footer className="relative w-full bg-[#2565eb] text-white pt-12 pb-8 px-10 mt-auto border-t-4 border-blue-400">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">


                <div className="md:w-1/2">
                    <h1 className="text-3xl font-black tracking-tighter mb-4 leading-none">
                        BOGOR<span className="text-blue-200">HISTORIA</span>
                    </h1>
                    <p className="text-sm opacity-80 leading-relaxed max-w-sm">
                        Platform edukasi sejarah yang merangkum perjalanan Kota Bogor
                        dari masa ke masa untuk generasi mendatang.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-12">
                    <div>
                        <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-blue-200">Navigasi</h4>
                        <ul className="space-y-2 text-sm font-medium">
                            <li><a href="#" className="hover:translate-x-1 inline-block transition-transform">Home</a></li>
                            <li><a href="#timeline" className="hover:translate-x-1 inline-block transition-transform">Lini Masa</a></li>
                            <li><a href="#about" className="hover:translate-x-1 inline-block transition-transform">Tentang</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-blue-200">Developer</h4>
                        <p className="text-sm font-medium mb-1">Muhamad Rafi Aenal Yakin</p>
                        <p className="text-[10px] opacity-60 uppercase tracking-tight">Fullstack Developer</p>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-medium opacity-50 uppercase tracking-widest">
                <p>&copy; 2026 HISTORIA BY RAFI</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white">Privacy</a>
                    <a href="#" className="hover:text-white">Terms</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;