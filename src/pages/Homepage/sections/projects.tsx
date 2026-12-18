import Project from "../../../components/project";
import projectsIcon from '../../../assets/projects-icon.png'
import bookStore from '../../../assets/book-store.png'
import urlShortner from '../../../assets/url-shortner.png'
import eCom from '../../../assets/e-com.png'
import passMan from '../../../assets/pass-man.png'
import { useLocation } from "react-router";
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";
import { useIsMobile } from "../../../util/is-mobile";


export default function Projects() {
    const { pathname } = useLocation()
    const isMobile = useIsMobile("(max-width:767px)")

    const para1 = 'Some of the things I’ve built, loved, and occasionally debugged at 2 a.m'
    const className = 'font-medium text-[42px] leading-11 text-white max-md:text-[19px] max-md:leading-5.5'
    const para2 = 'Stuff I’ve worked on and had fun building'

    const words = (pathname === '/' ? para1 : para2).split(' ').map(word => {
        return {
            text: word,
            className: className
        }
    })

    return (
        <>
            <section className={`flex justify-center items-center flex-col gap-9 max-md:gap-7 mt-30 ${pathname === '/projects' ? 'mb-50 mt-60 max-md:mt-40 max-md:mb-40' : ''}`}>
                <div className="flex items-center justify-center gap-1.5 py-2 px-2 border">
                    <img src={projectsIcon} alt="projects icon" height={24} width={24} />
                    <span className="text-xl font-medium">PROJECTS</span>
                </div>
                <div className={`${pathname === '/' ? 'w-275 max-md:w-fit flex justify-center max-md:mb-5 mb-7' : 'mb-7 max-md:mb-5'}`}>
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 max-md:h-5 max-md:w-2 h-10 bg-white rounded-none self-center"
                        wordsParentClassName={`${pathname === '/projects' ? 'flex gap-6 max-md:flex-wrap max-md:gap-2.5 max-md:gap-y-0 max-md:justify-center' : 'flex flex-wrap justify-center gap-y-0 gap-6 max-md:gap-2.5 max-md:gap-y-0'}`}
                    />
                </div>
                <div id="projects" className="flex flex-col gap-5 w-280.25 max-md:w-75">
                    <Project
                        link="https://e-com-web-app-frontend-node-react-e.vercel.app"
                        desc={isMobile ? "The Developer's Den: FS Bookstore web" : "The Developer's Den: Full Stack book E-com web app, REST API"}
                        iconSrc={bookStore}
                    />
                    <Project
                        link="https://github.com/rxfranky/Full-Stack-URL-Shortener"
                        desc={isMobile ? "URL Shortener: Full Stack url short.." : "URL Shortener: Full Stack web app for Shorting URLs, NEXT.js"}
                        iconSrc={urlShortner}
                    />
                    <Project
                        link="https://full-stack-password-manager-delta.vercel.app"
                        desc={isMobile ? "Password Manager: Secure FS Pass Man" : "Password Manager: Full Stack web app for Storing Passwords"}
                        iconSrc={passMan}
                    />
                    <Project
                        link="https://github.com/rxfranky/Full-Stack-Shopping-Web-App-Node.js-EJS"
                        desc={isMobile ? "E-Com: Full Stack web build using, EJS" : "E-Com: Full Stack web app build using, EJS Template engine"}
                        iconSrc={eCom}
                    />
                </div>
            </section>
        </>
    )
}