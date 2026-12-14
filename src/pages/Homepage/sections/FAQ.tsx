import FAQIcon from '../../../assets/FAQ.png'
import Faq from '../../../components/service'
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";


export default function FAQ() {
    const para = "Got a Question? Let’s Clear It Up"
    const className = 'font-medium text-[42px] text-white leading-11'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="FAQ" className="flex justify-center items-center flex-col gap-9 mt-30">
                <div className="flex items-center justify-center gap-1.5 py-2 px-2 border">
                    <img src={FAQIcon} alt="projects icon" height={24} width={24} />
                    <span className="text-xl font-medium">FAQ</span>
                </div>
                <div className="mb-4">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6"
                    />
                </div>
                <div className="bg-white p-12 w-fit">
                    <div className="w-256.25 border border-black text-black self-center py-5 px-7.5 flex flex-col justify-center items-center gap-6.5">
                        <Faq
                            title="What kind of clients do you typically work with?"
                            desc="I work with a wide range of clients, from startups and small businesses to creative professionals and established brands. Whether you're launching something new or refreshing your existing site, I tailor each project to your specific goals."
                        />
                        <Faq
                            title="What services do you offer?"
                            desc="My core services include web design, UI/UX design, responsive development, branding, and e-commerce design. I also offer design consultations and website audits if you're looking for expert feedback."
                        />
                        <Faq
                            title="How long does a typical project take?"
                            desc="Timelines vary depending on the scope, but most standard websites take between 2–5 weeks from initial concept to launch. I’ll provide a detailed timeline after our first consultation."
                        />
                        <Faq
                            title="What is your pricing structure?"
                            desc="Pricing is based on the scope and complexity of the project. After discussing your goals, I’ll send you a custom quote with clear deliverables and milestones."
                        />
                    </div>
                </div>
            </section>
        </>
    )
}