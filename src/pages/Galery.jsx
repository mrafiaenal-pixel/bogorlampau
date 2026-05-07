import { useRef, useEffect,useState } from "react";
import "../App.css";

const images = [
    "/galery/img1.jpg",
    "galery/img2.jpeg",
    "galery/img3.jpeg",
    "galery/img4.jpeg",
    "galery/img5.jpeg",
    "galery/img6.jpeg",
    "galery/img7.jpg",
    "galery/img8.jpg",
];

const imagess = [
    "/galeryy/1.jpg",
    "galeryy/2.jpg",
    "galeryy/3.jpg",
    "galeryy/4.jpeg",
    "galeryy/5.jpg",
    "galeryy/6.jpg",
    "galeryy/7.jpg",
    "galeryy/8.jpg",
];

function Galery() {
    const sectionRef = useRef(null);
    const glowRef = useRef(null);
    const[pos, setPos] = useState(false)

    useEffect(() => {
        const section = sectionRef.current;
        const glow = glowRef.current;

        const move = (e) => {
            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";
        };

        const show = () => {
            glow.style.display = "block";
        };

        const hide = () => {
            glow.style.display = "none";
        };
        const han = () => {
            setScrol(true);
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                setScrol(false);
            }, 150);
        }
        section.addEventListener("mousemove", move);
        section.addEventListener("mousemove", han);
        section.addEventListener("mouseenter", show);
        section.addEventListener("mouseleave", hide);

        return () => {
            section.removeEventListener("mousemove", move);
            section.removeEventListener("mouseenter", show);
            section.removeEventListener("mouseleave", hide);
            section.removeEventListener("mouseleave", han);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen w-full bg-white flex flex-col items-center justify-center"
        >
            <article className="grid grid-cols-1 gap-1 w-full px-1 h-[650px] overflow-hidden">

                <div
                    ref={glowRef}
                    className="fixed w-8 h-8 pointer-events-none rounded-full z-[9999]"
                    style={{
                        display: "none",
                        background:
                            "radial-gradient(circle, rgba(0,255,255,0.9), transparent)",
                        boxShadow: "0 0 20px rgba(0,255,255,0.7)",
                        transform: "translate(-50%, -50%)",
                    }}
                />

                <div className={`flex shrink-0 min-w-max ${pos ? 'animate-[spinM_30s_linear_infinite]' : 'animate-[spinM_25s_linear_infinite]'} gap-1`}>
                    {[...images, ...images, ...images].map((img, i) => (
                        <img key={i} src={img} className="w-[150px] object-cover rounded-2xl hover:scale-[1.1] transition-all duration-500" />
                    ))}
                </div>

                <div className={`flex shrink-0 min-w-max ${pos ? 'animate-[spinK_35s_linear_infinite]' : 'animate-[spinK_25s_linear_infinite]'} gap-1`}>
                    {[...imagess, ...imagess, ...imagess].map((img, i) => (
                        <img key={i} src={img} className="w-[150px] object-cover rounded-2xl hover:scale-[1.1] transition-all duration-500" />
                    ))}
                </div>

                <div className={`flex shrink-0 min-w-max animate-[spinM_13s_linear_infinite] gap-1`}>
                    {[...imagess, ...imagess, ...imagess].map((img, i) => (
                        <img key={i} src={img} className="w-[150px] object-cover rounded-2xl hover:scale-[1.1] transition-all duration-500" />
                    ))}
                </div>

                <div className={`flex shrink-0 min-w-max ${pos ? 'animate-[spinK_28s_linear_infinite]' : 'animate-[spinK_22s_linear_infinite]'} gap-1`}>
                    {[...images, ...images, ...images].map((img, i) => (
                        <img key={i} src={img} className="w-[150px] object-cover rounded-2xl hover:scale-[1.1] transition-all duration-500" />
                    ))}
                </div>

            </article>
        </section>
    );
}

export default Galery;