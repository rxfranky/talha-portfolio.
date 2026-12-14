import Tool from "../../../components/tool"
import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiExpress, SiPostgresql, SiMongodb } from 'react-icons/si'
import { RiNextjsLine } from 'react-icons/ri'
import gearIcon from '../../../assets/gear.png'
import { TypewriterEffect } from "../../../components/ui/typewriter-effect";


export default function Tools() {
    const para = "My digital toolbox"
    const className = 'font-medium text-[42px] text-white leading-11'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <section id="tools" className="flex justify-center items-center flex-col gap-9 mt-30">
                <div className="flex items-center justify-center gap-1.5 py-2 px-2 border">
                    <img src={gearIcon} alt="projects icon" height={24} width={24} />
                    <span className="text-xl font-medium">TOOLS</span>
                </div>
                <div className="mb-7 ">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6"
                    />
                </div>
                <div id="projects" className="w-280.25 grid grid-cols-2 justify-items-center gap-x-24.75 gap-y-5">
                    <Tool Icon={FaReact} desc="UI Library for Javascript" title="React" strength="80" />
                    <Tool Icon={FaNodeJs} desc="Runtime for Javascript" title="Node.js" strength="80" />
                    <Tool Icon={SiExpress} desc="Framework for Node.js" title="Express.js" strength="90" />
                    <Tool Icon={SiPostgresql} desc="Schema based Database" title="PostgreSQL" strength="80" />
                    <Tool Icon={SiMongodb} desc="Schema less Database" title="MongoDB" strength="70" />
                    <Tool Icon={RiNextjsLine} desc="Full stack Framework for javascript" title="Next.js" strength="60" />
                </div>
            </section>
        </>
    )
}