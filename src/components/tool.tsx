import type { IconType } from 'react-icons/lib';
import { motion, AnimatePresence, useMotionValue, useAnimate, useInView, useTransform } from 'motion/react'
import { useState, useEffect } from 'react';


export default function Tool({ Icon, title, desc, strength }: { Icon: IconType; title: string; desc: string; strength: string }) {
    const [onHover, setOnHover] = useState<boolean>(false)
    const count = useMotionValue(0)
    const rounded = useTransform(count, (val) => `${Math.round(val)}%`)
    const [ref, animate] = useAnimate()
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return;
        const control = animate(count, +strength, { duration: 2 })

        return () => control.stop()
    }, [isInView, strength, count])

    return (
        <>
            <div
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
                className='relative w-fit'
                ref={ref}
            >
                <AnimatePresence>
                    {onHover && (
                        <div className="absolute w-full flex justify-between">
                            <motion.div
                                className="flex flex-col items-start"
                                initial={{ x: 0, y: 0, opacity: 0 }}
                                animate={{ x: -6, y: -6, opacity: 1 }}
                                exit={{ x: 0, y: 0, opacity: 0 }}
                            >
                                <span className="h-px w-5 bg-white"></span>
                                <span className="h-5 w-px bg-white"></span>
                            </motion.div>
                            <motion.div
                                className="flex flex-col items-end"
                                initial={{ x: 0, y: 0, opacity: 0 }}
                                animate={{ x: 6, y: -6, opacity: 1 }}
                                exit={{ x: 0, y: 0, opacity: 0 }}
                            >
                                <span className="h-px w-5 bg-white"></span>
                                <span className="h-5 w-px bg-white"></span>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
                <div id="parent" className='flex justify-between w-127.75 max-md:w-80 max-md:p-2 p-2.5 border items-center'>
                    <div className='flex gap-4 items-center justify-center'>
                        <div className='bg-white p-2.5 max-md:p-2 flex justify-center items-center'><Icon className='text-black size-13 max-md:size-11.5' /></div>
                        <div>
                            <span className='text-3xl max-md:text-xl'>{title}</span>
                            <p className='text-[16px] max-md:text-[10px] mt-2'>{desc}</p>
                        </div>
                    </div>
                    <motion.span className='text-2xl max-md:text-xl font-medium'>{rounded}</motion.span>
                </div>
                <AnimatePresence>
                    {onHover && (
                        <div className="absolute w-full bottom-0 flex justify-between">
                            <motion.div
                                className="flex flex-col items-start"
                                initial={{ x: 0, y: 0, opacity: 0 }}
                                animate={{ x: -6, y: 6, opacity: 1 }}
                                exit={{ x: 0, y: 0, opacity: 0 }}
                            >
                                <span className="h-5 w-px bg-white"></span>
                                <span className="h-px w-5 bg-white"></span>
                            </motion.div>
                            <motion.div
                                className="flex flex-col items-end"
                                initial={{ x: 0, y: 0, opacity: 0 }}
                                animate={{ x: 6, y: 6, opacity: 1 }}
                                exit={{ x: 0, y: 0, opacity: 0 }}
                            >
                                <span className="h-5 w-px bg-white"></span>
                                <span className="h-px w-5 bg-white"></span>
                            </motion.div>
                        </div>)}
                </AnimatePresence>
            </div>
        </>
    )
}