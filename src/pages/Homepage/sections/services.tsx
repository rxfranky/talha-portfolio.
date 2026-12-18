import Service from "../../../components/service";
import serviceIcon from '../../../assets/services.png'
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";


export default function Services() {
    const para = "What I do best"
    const className = 'font-medium text-[42px] text-white leading-11 max-md:text-[19px] max-md:leading-5.5'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="services-sec" className="flex justify-center max-md:gap-7 items-center flex-col gap-9">
                <div className="flex items-center justify-center gap-1.5 py-2 px-2 border">
                    <img src={serviceIcon} alt="projects icon" height={24} width={24} />
                    <span className="text-xl font-medium">SERVICES</span>
                </div>
                <div className="mb-4">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 max-md:h-5 max-md:w-2 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6 max-md:gap-2.5"
                    />
                </div>
                <div className="bg-white p-12 max-md:p-4.5 w-fit">
                    <div className="w-256.25 max-md:w-82.5 border border-black text-black self-center py-5 px-7.5 flex flex-col justify-center items-center gap-6.5 max-md:gap-2 max-md:px-3 max-md:py-2">
                        <Service
                            title="Web Development"
                            desc="Initial concept and architecture planning Custom coding and development Testing and deploymentWhether you’re looking for a sleek marketing site or a complex web platform, Alex ensures your project is completed on time, with clean code and exceptional functionality that exceeds your expectations."
                        />
                        <Service
                            title="UI/UX Design"
                            desc="Conducting user research and creating personas.  Developing wireframes and interactive prototypes.  Designing visually stunning, intuitive interfaces.  The result is an engaging and accessible design that enhances usability and drives user satisfaction. Alex ensures your website or application not only looks impressive but also aligns with your business objectives."
                        />
                        <Service
                            title="Web Application Development"
                            desc="User authentication and secure login systems.  Real-time data updates.  Integration with third-party APIs.  This service delivers powerful, user-friendly applications that are both functional and scalable, ensuring they grow with your business."
                        />
                        <Service
                            title="SEO Optimization"
                            desc="In today’s competitive digital landscape, having a website isn’t enough. To attract visitors and grow your business, your website needs to be optimized for search engines. Alex Devine offers comprehensive SEO services to boost your website’s visibility, drive organic traffic, and enhance user engagement."
                        />
                    </div>
                </div>
            </section>
        </>
    )
}