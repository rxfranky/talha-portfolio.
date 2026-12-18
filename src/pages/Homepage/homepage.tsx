import { InfiniteMovingCards } from "../../components/ui/infinite-moving-cards"
import About from "./sections/about"
import FAQ from "./sections/FAQ"
import Projects from "./sections/projects"
import Services from "./sections/services"
import Tools from "./sections/tools"
import { TypewriterEffect } from "../../components/ui/typewriter-effect"
import { EncryptedText } from "../../components/ui/encrypted-text"
import { useEffect } from "react"
import { useLocation } from "react-router"


export default function Homepage() {
    const { hash } = useLocation()
    const skills = ["React.js", 'Next.js', 'Node.js', 'Tailwindcss', 'Javascript', 'Typescript', 'React-Router', 'Tanstack Query', 'Git', 'GitHub', 'HTML', 'CSS', 'Motion', 'Express-Validator', 'JWT'];

    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }, [hash])

    const words = [
        {
            text: 'WEB',
            className: 'text-3xl max-md:text-lg text-white md:mt-0.5 font-normal'
        },
        {
            text: 'DEVELOPER',
            className: 'text-3xl max-md:text-lg text-white md:mt-0.5 font-normal'
        }
    ]

    return (
        <>
            <main id="parent">
                <section id="top" className="bg-[url('../src/assets/my-photo-bg.png')] max-md:bg-[url('../src/assets/my-photo-mobile.png')] bg-cover bg-center h-screen relative">
                    <div className="absolute bottom-6 max-md:bottom-2.5">
                        <TypewriterEffect
                            cursorClassName="w-2.5 max-md:w-2 h-9 max-md:h-6 bg-white rounded-none"
                            className="ml-2.5 max-md:ml-1.5"
                            words={words}
                            wordsParentClassName="flex gap-4 max-md:gap-2"
                        />
                        <h1 className="text-[170px] max-md:text-[45px] max-md:leading-8.5 mt-7 max-md:mt-1.5 leading-31 font-[450] md:tracking-wide ml-5 max-md:ml-2.5 text-nowrap"><EncryptedText text="Md Talha" revealDelayMs={85} /></h1>
                    </div>
                </section>
                <About />
                <Projects />
                <section className="my-50 max-md:my-30">
                    <InfiniteMovingCards items={skills} className="max-md:w-110 max-sm:w-78" speed="slow" />
                </section>
                <Services />
                <Tools />
                <FAQ />
            </main>
        </>
    )
}
