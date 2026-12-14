import myPic from '../assets/my-photo-bg.png'
import { NavLink, useLocation } from 'react-router'


export default function Footer() {
    const { pathname } = useLocation()

    function handleClick(e: any, id: string) {
        e.preventDefault()
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    return (
        <>
            <div id="parent" className='border mx-2.5 mb-2.5 mt-18 flex'>
                <div id="pic" className='h-195.25 w-156.5 border-r'>
                    <img className='object-cover h-full w-full' src={myPic} alt="talha-photo" />
                </div>
                <div id="right-sec" className='flex flex-col justify-between w-[54vw]'>
                    <div id="up-sec">
                        <p className='text-[106px] leading-26 text-center'>SAHID AFRIDI</p>
                        <p className='flex justify-between px-3 mt-5'>
                            <span className='text-xl hover:underline'>mdtalha9434@gmail.com</span>
                            <span className='text-xl hover:underline'>+91 7634849434</span>
                        </p>
                    </div>
                    <div id="btm-sec" className='flex justify-between items-end mb-3 px-3 text-xl'>
                        <ul>
                            <NavLink to={'/'} className={'hover:underline'}>
                                <li>HOME</li>
                            </NavLink>
                            <NavLink to={'/projects'} className={'hover:underline'}>
                                <li>PROJECTS</li>
                            </NavLink>
                            <NavLink to={pathname !== '/' ? '/#services-sec' : ''} className={'hover:underline'}>
                                <li onClick={(e) => { pathname === '/' && handleClick(e, 'services-sec') }}>SERVICES</li>
                            </NavLink>
                            <NavLink to={'/contact'} className={'hover:underline'}>
                                <li>CONTACT</li>
                            </NavLink>
                            <li className='border px-1.5 py-0.5 mt-3'>PRIVACY POLICY</li>
                        </ul>
                        <ul className='text-end'>
                            <NavLink to={'https://github.com/rxfranky'} className={'hover:underline'}>
                                <li>GITHUB</li>
                            </NavLink>
                            <NavLink to={'https://x.com/mdtalha06'} className={'hover:underline'}>
                                <li>X [TWITTER]</li>
                            </NavLink>
                            <NavLink to={'https://instagram.com/rx_franky'} className={'hover:underline'}>
                                <li>INSTAGRAM</li>
                            </NavLink>
                            <li className='border px-1.5 py-0.5 mt-3'>TERMS & CONDITIONS</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}