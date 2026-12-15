import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'


export default function FooterLink({ text, underLineW }: { text: string; underLineW: number }) {
    const [showUnderline, setShowUnderline] = useState<boolean>(false)

    return (
        <>
            <div className='text-xl h-5.5' onMouseEnter={() => setShowUnderline((val) => !val)} onMouseLeave={() => setShowUnderline((val) => !val)}>
                <p className='leading-5'>{text}</p>
                <AnimatePresence>
                    {showUnderline && (
                        <motion.div
                            initial={{ height: 1.5, width: 0, backgroundColor: 'white' }}
                            animate={{ height: 1.5, width: underLineW, backgroundColor: 'white' }}
                            exit={{ height: 1.5, width: 0, backgroundColor: 'white' }}
                        ></motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    )
}