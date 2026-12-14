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
            className: 'text-3xl text-white mt-0.5 font-normal'
        },
        {
            text: 'DEVELOPER',
            className: 'text-3xl text-white mt-0.5 font-normal'
        }
    ]

    return (
        <>
            <main id="parent">
                <section id="top" className="bg-[url('../src/assets/my-photo-bg.png')] bg-cover bg-center min-h-screen relative">
                    <div className="absolute bottom-6">
                        <TypewriterEffect
                            cursorClassName="w-2.5 h-9 bg-white rounded-none"
                            className="ml-2.5"
                            words={words}
                            wordsParentClassName="flex gap-4"
                        />
                        <h1 className="text-[170px] mt-7 leading-31 font-[450] tracking-wide ml-5 text-nowrap"><EncryptedText text="Md Talha" revealDelayMs={80} /></h1>
                    </div>
                </section>
                <About />
                <Projects />
                <section className="my-50">
                    <InfiniteMovingCards items={skills} speed="slow" />
                </section>
                <Services />
                <Tools />
                <FAQ />
            </main>
        </>
    )
}
