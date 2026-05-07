import React, { useLayoutEffect, useRef,useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Aksara() {
    const containerRef = useRef(null);
    const wrapperRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const sections = gsap.utils.toArray(".panel");

            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (sections.length - 1),
                    end: () => "+=" + wrapperRef.current.offsetWidth
                }
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            <section ref={containerRef} className="overflow-hidden">
                <div ref={wrapperRef} className="flex w-[200vw]">

                    <div className="panel w-screen h-screen flex justify-center items-center bg-white">
                        <h1 className="text-[3rem] font-bold">
                            ᮓᮤ ᮔᮥ ᮊᮤᮝᮛᮤ ᮍᮔ᮪ᮎᮤᮊ᮪ ᮔᮥ, ᮘᮤᮠᮛᮤ
                        </h1>
                    </div>

                    <div className="panel w-screen h-screen flex justify-center items-center bg-gray-100">
                        <h1 className="text-[3rem] font-bold">
                            ᮞᮦᮏ ᮃᮚᮨᮔ, ᮞᮙ᮪ᮕᮦᮛᮦᮔ ᮏᮌ
                        </h1>
                    </div>

                </div>
            </section>
        </>
    );
}

export default Aksara;