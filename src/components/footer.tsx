import myPic from '../assets/my-photo-bg.png'
import { NavLink, useLocation } from 'react-router'
import FooterLink from './footer-link'
import { motion } from 'motion/react'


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
                        <div className='flex justify-between px-3 mt-6'>
                            <FooterLink underLineW={252} text='mdtalha9434@gmail.com' />
                            <FooterLink text='+91 7634849434' underLineW={168} />
                        </div>
                    </div>
                    <div id="btm-sec" className='flex justify-between items-end mb-3 px-3 text-xl'>
                        <div className='flex flex-col gap-0.5'>
                            <NavLink to={'/'}>
                                <FooterLink underLineW={47} text='HOME' />
                            </NavLink>
                            <NavLink to={'/projects'}>
                                <FooterLink text='PROJECTS' underLineW={95} />
                            </NavLink>
                            <NavLink to={pathname !== '/' ? '/#services-sec' : ''} onClick={(e) => { pathname === '/' && handleClick(e, 'services-sec') }}>
                                <FooterLink text='SERVICES' underLineW={95} />
                            </NavLink>
                            <NavLink to={'/contact'}>
                                <FooterLink text='CONTACT' underLineW={80} />
                            </NavLink>
                            <motion.p transition={{ duration: 0.4 }} whileHover={{ backgroundColor: 'white', color: 'black' }} className='border cursor-pointer px-1.5 py-0.5 mt-2.5'>PRIVACY POLICY</motion.p>
                        </div>
                        <div className='flex flex-col items-end gap-0.5 justify-end'>
                            <NavLink to={'https://github.com/rxfranky'}>
                                <FooterLink text='GITHUB' underLineW={71} />
                            </NavLink>
                            <NavLink to={'https://x.com/mdtalha06'}>
                                <FooterLink text='X [TWITTER]' underLineW={129} />
                            </NavLink>
                            <NavLink to={'https://instagram.com/rx_franky'}>
                                <FooterLink text='INSTAGRAM' underLineW={107} />
                            </NavLink>
                            <motion.p transition={{ duration: 0.4 }} whileHover={{ backgroundColor: 'white', color: 'black' }} className='border cursor-pointer px-1.5 py-0.5 mt-2.5'>TERMS & CONDITIONS</motion.p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}