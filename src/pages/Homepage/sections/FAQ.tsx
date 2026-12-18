import FAQIcon from '../../../assets/FAQ.png'
import Faq from '../../../components/service'
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";


export default function FAQ() {
    const para = "Got a Question? Let’s Clear It Up"
    const className = 'font-medium text-[42px] text-white leading-11 max-md:text-[18px] max-md:leading-5'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="FAQ" className="flex justify-center items-center flex-col max-md:gap-7 gap-9 mt-30">
                <div className="flex items-center justify-center gap-1.5 py-2 px-2 border">
                    <img src={FAQIcon} alt="projects icon" height={24} width={24} />
                    <span className="text-xl font-medium">FAQ</span>
                </div>
                <div className="mb-4">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 max-md:h-5 max-md:w-2 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6 max-md:gap-2.5"
                    />
                </div>
                <div className="bg-white p-12 max-md:p-4.5 w-fit">
                    <div className="w-256.25 max-md:w-82.5 max-md:overflow-clip border border-black text-black self-center py-5 px-7.5 max-md:px-3 max-md:gap-2 max-md:py-2 flex flex-col justify-center items-center gap-6.5">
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