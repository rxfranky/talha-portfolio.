import { FaUser } from "react-icons/fa";
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";

export default function About() {

    const para = "Building ideas with code, coffee, and a bit of chaos"
    const className = 'font-medium text-[42px] text-white leading-11 max-md:text-[19px] max-md:leading-5.5'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="about-sec" className="flex flex-col gap-9 max-md:gap-7 items-center justify-center mt-20">
                <div className="flex items-center justify-center gap-1.5 border px-2 py-px">
                    <FaUser size={18} />
                    <span className="text-xl font-medium">ABOUT ME</span>
                </div>
                <div className="mb-4">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 max-md:h-5 max-md:w-2 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6 max-md:flex max-md:flex-wrap max-md:justify-center max-md:gap-y-0 max-md:gap-2"
                    />
                </div>
                <div className="bg-white p-12 max-md:p-4.5 w-fit">
                    <p className="text-[28px] max-md:text-[15px] border border-black text-black w-256.25 max-md:w-82.5 h-44 max-md:h-fit py-1 px-6.5 max-md:px-2">
                        Talha is a skilled developer with 1+ years of experience in building responsive web applications using React, Node.js, and Tailwind CSS. They focus on clean code and user-centric design.
                    </p>
                </div>
            </section>
        </>
    )
}