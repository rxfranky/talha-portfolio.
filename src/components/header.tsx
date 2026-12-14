import { useLocation, NavLink } from "react-router"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"


export default function Header() {
    const { pathname } = useLocation()
    const [onHover, setOnHover] = useState<{ id: string; val: boolean }>({ id: '', val: false })
    const [xVal, setXVal] = useState<{ val: [number, number, number]; id: string }>({ val: [0, 0, 0], id: '' })
    const [yVal, setYVal] = useState<{ val: [number, number, number]; id: string }>({ val: [0, 0, 0], id: '' })

    function handleOnMouseEnterOrOnMouseLeave({ id, event }: { id: string; event: string }) {
        if (event === 'mouseEnter') {
            if (id === 'projects') {
                setOnHover({ id: 'projects', val: true })
                setXVal({ val: [0, -3.5, 0], id: 'projects' })
                setYVal({ val: [0, -3.5, 0], id: 'projects' })
            }
            if (id === 'home') {
                setOnHover({ id: 'home', val: true })
                setXVal({ val: [0, -3.5, 0], id: 'home' })
                setYVal({ val: [0, -3.5, 0], id: 'home' })
            }
            if (id === 'services') {
                setOnHover({ id: 'services', val: true })
                setXVal({ val: [0, -3.5, 0], id: 'services' })
                setYVal({ val: [0, -3.5, 0], id: 'services' })
            }
            if (id === 'about') {
                setOnHover({ id: 'about', val: true })
                setXVal({ val: [0, -3.5, 0], id: 'about' })
                setYVal({ val: [0, -3.5, 0], id: 'about' })
            }
            if (id === 'contact') {
                setOnHover({ id: 'contact', val: true })
            }
        }

        if (event === 'mouseLeave') {
            if (id === 'projects') {
                setOnHover({ id: 'project', val: false })
                setXVal({ val: [0, 3.5, 0], id: 'projects' })
                setYVal({ val: [0, 3.5, 0], id: 'projects' })
            }
            if (id === 'home') {
                setOnHover({ id: 'home', val: false })
                setXVal({ val: [0, 3.5, 0], id: 'home' })
                setYVal({ val: [0, 3.5, 0], id: 'home' })
            }
            if (id === 'services') {
                setOnHover({ id: 'services', val: false })
                setXVal({ val: [0, 3.5, 0], id: 'services' })
                setYVal({ val: [0, 3.5, 0], id: 'services' })
            }
            if (id === 'about') {
                setOnHover({ id: 'about', val: false })
                setXVal({ val: [0, 3.5, 0], id: 'about' })
                setYVal({ val: [0, 3.5, 0], id: 'about' })
            }
            if (id === 'contact') {
                setOnHover({ id: 'contact', val: false })
            }
        }
    }

    function handleClick(e: any, id: string) {
        e.preventDefault()
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    return (
        <>
            <div id="parent" className="w-full flex justify-center absolute top-2.5 z-10">
                <nav className="flex justify-between border items-center w-[99.6%] h-20.5">
                    <NavLink to={'/'}>
                        <div onClick={() => setOnHover({ id: '', val: false })} className="text-3xl ml-1.5 font-light flex flex-col tracking-[-2.5px]">
                            <span className="leading-6.5">Md/&gt;</span>
                            <span className="leading-6.5">Talha</span>
                        </div>
                    </NavLink>

                    <ul className="flex items-center gap-3 mr-2.5">
                        <NavLink
                            to={'/'}
                            onMouseEnter={() => pathname !== '/' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseEnter', id: 'home' }) : ''}
                            onMouseLeave={() => pathname !== '/' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseLeave', id: 'home' }) : ''}
                        >
                            <motion.div
                                className="flex items-center justify-center gap-2 w-[83.5px]"
                                animate={{ x: xVal.id === 'home' ? xVal.val : '', y: yVal.id === 'home' ? yVal.val : '' }}
                                transition={{ duration: 0.1, stiffness: 900 }}
                            >
                                {((onHover.id === 'home' && onHover.val) || pathname === '/') && (<span className="text-2xl">
                                    &lt;
                                </span>)}
                                <li>Home</li>
                                {((onHover.id === 'home' && onHover.val) || pathname === '/') && (<span className="text-2xl">
                                    &gt;
                                </span>)}
                            </motion.div>
                        </NavLink>
                        <NavLink
                            to={'/projects'}
                            onMouseEnter={() => pathname !== '/projects' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseEnter', id: 'projects' }) : ''}
                            onMouseLeave={() => pathname !== '/projects' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseLeave', id: 'projects' }) : ''}
                        >
                            <motion.div
                                className="flex items-center justify-center gap-2 w-30.5"
                                animate={{ x: xVal.id === 'projects' ? xVal.val : '', y: yVal.id === 'projects' ? yVal.val : '' }}
                                transition={{ duration: 0.1, stiffness: 900 }}
                            >
                                {((onHover.id === 'projects' && onHover.val) || pathname === '/projects') && (<span className="text-2xl">
                                    &lt;
                                </span>)}
                                <li>Projects</li>
                                {((onHover.id === 'projects' && onHover.val) || pathname === '/projects') && (<span className="text-2xl">
                                    &gt;
                                </span>)}
                            </motion.div>
                        </NavLink>
                        <NavLink
                            to={pathname !== '/' ? '/#services-sec' : ''}
                            onMouseEnter={() => pathname !== '/services' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseEnter', id: 'services' }) : ''}
                            onMouseLeave={() => pathname !== '/services' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseLeave', id: 'services' }) : ''}
                            onClick={(e) => { pathname === '/' && handleClick(e, 'services-sec') }}
                        >
                            <motion.div
                                className="flex items-center justify-center gap-2 w-30.5"
                                animate={{ x: xVal.id === 'services' ? xVal.val : '', y: yVal.id === 'services' ? yVal.val : '' }}
                                transition={{ duration: 0.1, stiffness: 900 }}
                            >
                                {((onHover.id === 'services' && onHover.val) || pathname === '/services') && (<span className="text-2xl">
                                    &lt;
                                </span>)}
                                <li>Services</li>
                                {((onHover.id === 'services' && onHover.val) || pathname === '/services') && (<span className="text-2xl">
                                    &gt;
                                </span>)}
                            </motion.div>
                        </NavLink>
                        <NavLink
                            to={pathname !== '/' ? '/#about-sec' : ''}
                            onMouseEnter={() => pathname !== '/about' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseEnter', id: 'about' }) : ''}
                            onMouseLeave={() => pathname !== '/about' ? handleOnMouseEnterOrOnMouseLeave({ event: 'mouseLeave', id: 'about' }) : ''}
                            onClick={(e) => { pathname === '/' && handleClick(e, 'about-sec') }}
                        >
                            <motion.div
                                className="flex items-center justify-center gap-2 w-23.25"
                                animate={{ x: xVal.id === 'about' ? xVal.val : '', y: yVal.id === 'about' ? yVal.val : '' }}
                                transition={{ duration: 0.1, stiffness: 900 }}
                            >
                                {((onHover.id === 'about' && onHover.val) || pathname === '/about') && (<span className="text-2xl">
                                    &lt;
                                </span>)}
                                <li>About</li>
                                {((onHover.id === 'about' && onHover.val) || pathname === '/about') && (<span className="text-2xl">
                                    &gt;
                                </span>)}
                            </motion.div>
                        </NavLink>
                        <NavLink
                            to={'/contact'}
                            onMouseEnter={() => handleOnMouseEnterOrOnMouseLeave({ event: 'mouseEnter', id: 'contact' })}
                            onMouseLeave={() => handleOnMouseEnterOrOnMouseLeave({ event: 'mouseLeave', id: 'contact' })}
                        >
                            <div className="relative">
                                <AnimatePresence>
                                    {(onHover.id === 'contact' && onHover.val) && (
                                        <div className="absolute w-full -top-1.75">
                                            <motion.div
                                                className="flex flex-col items-start absolute -left-1"
                                                initial={{ x: 4, y: 4, opacity: 0 }}
                                                animate={{ x: 0, y: 0, opacity: 1 }}
                                                exit={{ x: 4, y: 4, opacity: 0 }}
                                            >
                                                <span className="h-px w-5 bg-white"></span>
                                                <span className="h-5 w-px bg-white"></span>
                                            </motion.div>
                                            <motion.div
                                                className="flex flex-col items-end absolute -right-1"
                                                initial={{ x: -4, y: 4, opacity: 0 }}
                                                animate={{ x: 0, y: 0, opacity: 1 }}
                                                exit={{ x: -4, y: 4, opacity: 0 }}
                                            >
                                                <span className="h-px w-5 bg-white"></span>
                                                <span className="h-5 w-px bg-white"></span>
                                            </motion.div>
                                        </div>
                                    )}
                                </AnimatePresence>
                                <li className="px-4.5 py-3.5 bg-white text-black text-xl font-[450]">Contact</li>
                                <AnimatePresence>
                                    {(onHover.id === 'contact' && onHover.val) && (<div className="absolute w-full bottom-3.5">
                                        <motion.div
                                            className="flex flex-col items-start absolute -left-1"
                                            initial={{ x: 4, y: -4, opacity: 0 }}
                                            animate={{ x: 0, y: 0, opacity: 1 }}
                                            exit={{ x: 4, y: -4, opacity: 0 }}
                                        >
                                            <span className="h-5 w-px bg-white"></span>
                                            <span className="h-px w-5 bg-white"></span>
                                        </motion.div>
                                        <motion.div
                                            className="flex flex-col items-end absolute -right-1"
                                            initial={{ x: -4, y: -4, opacity: 0 }}
                                            animate={{ x: 0, y: 0, opacity: 1 }}
                                            exit={{ x: -4, y: -4, opacity: 0 }}
                                        >
                                            <span className="h-5 w-px bg-white"></span>
                                            <span className="h-px w-5 bg-white"></span>
                                        </motion.div>
                                    </div>)}
                                </AnimatePresence>
                            </div>
                        </NavLink>
                    </ul>
                </nav>
            </div>
        </>
    )
}