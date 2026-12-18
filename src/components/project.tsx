import square from '../assets/square.png'
import { TypewriterEffect } from './ui/typewriter-effect';
import { PinContainer } from './ui/3d-pin';


export default function Project({ iconSrc, desc, link }: { iconSrc: string; desc: string; link: string }) {
    const para = desc
    const className = 'text-2xl text-black font-[450] max-md:text-[10px]'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    return (
        <>
            <div className="bg-white flex justify-between items-center p-px">
                <div className="flex gap-2 max-md:gap-1 items-center justify-center ml-3 max-md:ml-1">
                    <img src={iconSrc} alt="book-store icon" className='size-6.25 max-md:size-4.5' />
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-6.5 max-md:h-3.5 max-md:w-1 bg-black rounded-none self-center"
                        wordsParentClassName='flex gap-2.5 max-md:gap-1 max-md:items-center'
                        wordsClassName='tracking-tighter max-md:leading-0'
                    />
                </div>
                <div className="bg-black flex items-center justify-center">
                    <PinContainer
                        href={link}
                        title={desc.split(':')[0]}
                        className='top-[15.5px] left-[15.5px] max-md:top-2.5 max-md:left-2.5'
                    >
                        <img src={square} className='size-7.75 max-md:size-5' height={31} width={31} alt="square-icon" />
                    </PinContainer >
                </div>
            </div>
        </>
    )
}