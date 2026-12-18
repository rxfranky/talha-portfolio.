import { useState } from "react";
import { motion } from 'motion/react'

export default function Service({ title, desc }: { title: string; desc: string }) {
    const [showPara, setShowPara] = useState<boolean>(false)
    return (
        <>
            <motion.div layout onClick={() => setShowPara((val) => !val)} className="border border-black w-full px-2.5 cursor-pointer">
                <motion.div layout animate={{ y: showPara ? 7 : 0 }} className="flex justify-between items-center">
                    <span className="md:text-3xl">{title}</span>
                    <motion.span animate={{ rotate: showPara ? 45 : 0 }} className="md:text-2xl">+</motion.span>
                </motion.div>
                {showPara && <p className="text-xl max-md:text-sm opacity-80 mt-1.5 mb-2">{desc}</p>}
            </motion.div>
        </>
    )
}