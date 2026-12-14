import { FaUser } from "react-icons/fa";
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";

export default function About() {

    const para = "Building ideas with code, coffee, and a bit of chaos"
    const className = 'font-medium text-[42px] text-white leading-11'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="about-sec" className="flex flex-col gap-9 items-center justify-center mt-20">
                <div className="flex items-center justify-center gap-1.5 border px-2 py-px">
                    <FaUser size={18} />
                    <span className="text-xl font-medium">ABOUT ME</span>
                </div>
                <div className="mb-4">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6"
                    />
                </div>
                <div className="bg-white p-12 w-fit">
                    <p className="text-[28px] border border-black text-black w-256.25 h-44 py-1 px-6.5">
                        Talha is a skilled developer with 1+ years of experience in building responsive web applications using React, Node.js, and Tailwind CSS. They focus on clean code and user-centric design.
                    </p>
                </div>
            </section>
        </>
    )
}