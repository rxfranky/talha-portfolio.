import contactIcon from '../assets/contact.png'
import FAQ from './Homepage/sections/FAQ'
import { VscTerminalCmd } from 'react-icons/vsc'
import { TfiAngleDown } from 'react-icons/tfi'
import { motion } from 'motion/react'
import { useActionState, useState, useEffect } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { postContactForm, wakeServer } from '../util/http-reqs'
import Error from './error'
import { TypewriterEffect } from '../components/ui/typewriter-effect'

// interface mutateRes {
//     mutate: any;
//     isError: boolean;
//     error: any,
//     isPending: boolean;
//     data: { emailSent: boolean }
// }

export default function Contact() {
    const [showDropdown, setShowDropdown] = useState<boolean>(false)
    const [actionState, formAction, isSubmitting] = useActionState(handleSubmit, null)
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

    const { isPending: qIsPending, isError: qISError, error: qError }: any = useQuery({
        queryKey: ['wakeup-server'],
        queryFn: wakeServer,
        gcTime: 14 * 60 * 1000,
        staleTime: 14 * 60 * 1000
    })

    const { mutate, isError, error, isPending, data }: any = useMutation({
        mutationKey: ['send-msg'],
        mutationFn: postContactForm,
        onSuccess: (data) => {
            if (data.emailSent) {
                setIsSubmitted(true)
            }
        }
    })

    function handleSubmit(initialState: any, formData: any) {
        const formDataObj = Object.fromEntries(formData)
        mutate(formDataObj)
        return null
    }

    useEffect(() => {
        let timerId: number;
        if (data?.emailSent) {
            timerId = setTimeout(() => {
                setIsSubmitted(false)
            }, 2000);
        }
        return () => clearTimeout(timerId)
    }, [data])

    if ((isError && !error.valiErrors) || qISError) {
        return <Error statusCode={error?.statusCode || qError?.statusCode} msg={error?.message || qError?.message} />
    }

    const para = "Have an Idea? Let’s Make It Real"
    const className = 'font-medium text-[42px] text-white leading-11 max-md:text-[19px] max-md:leading-5.5'

    const words = (para.split(' ').map((word) => {
        return {
            text: word,
            className
        }
    }))

    const words2 = [
        {
            text: 'Server  ',
            className: 'text-2xl text-black font-medium'
        },
        {
            text: 'waking...',
            className: 'text-2xl text-black font-medium'
        }
    ]
    const words3 = [
        {
            text: '/CONTACT',
            className: 'text-2xl text-black font-medium'
        },
        {
            text: 'FORM',
            className: 'text-2xl text-black font-medium'
        }
    ]

    return (
        <>
            <section className="flex justify-center items-center flex-col gap-9 mt-60">
                <div className="flex items-center justify-center gap-1.5 py-1 px-2 border">
                    <img src={contactIcon} alt="projects icon" height={25} width={25} />
                    <span className="text-xl font-medium">CONTACT</span>
                </div>
                <div className="mb-7">
                    <TypewriterEffect
                        words={words}
                        cursorClassName="w-2.5 h-10 max-md:h-5 max-md:w-2 bg-white rounded-none self-center"
                        wordsParentClassName="flex gap-6 max-md:gap-2.5"
                    />
                </div>
                <div id="form" className="w-280.25 max-md:w-fit border">
                    <div id="top" className='flex gap-1 items-center bg-white py-0.5 pl-1'>
                        <VscTerminalCmd className='size-7 bg-black text-white p-0.5' />
                        <TypewriterEffect words={qIsPending ? words2 : words3} wordsParentClassName='flex gap-2' cursorClassName="w-2.5 h-6.5 bg-black rounded-none self-center" />
                    </div>
                    <div className='p-6 max-md:p-3'>
                        <form onClick={() => setShowDropdown(false)} className='flex flex-col gap-5 max-md:gap-3' action={formAction}>
                            <div className='flex flex-col' id="form-compo">
                                <label className='text-2xl max-md:text-xl mb-1' htmlFor="name">FULL NAME*</label>
                                <input className='text-4xl max-md:text-2xl focus:outline-0 placeholder:text-white p-3 max-md:p-1.5 border' required id='name' type="text" name='name' placeholder='[Your Name]' />
                            </div>
                            <div className='flex flex-col' id="form-compo">
                                <label className='text-2xl max-md:text-xl mb-1' htmlFor="email">EMAIL*</label>
                                <input className='text-4xl max-md:text-2xl max-md:p-1.5 focus:outline-0 placeholder:text-white p-3 border' required id='email' type="email" name='email' placeholder='[example@gmail.com]' />
                            </div>
                            <div className='flex flex-col relative'>
                                <label className='text-2xl max-md:text-xl mb-1'>LOCATION*</label>
                                <motion.span animate={{ rotate: showDropdown ? 180 : 0 }} className='absolute cursor-pointer right-3.5 top-15 max-md:top-12'><TfiAngleDown /></motion.span>
                                <input
                                    className='text-4xl max-md:text-2xl no-datalist-arrow placeholder:text-white p-3 max-md:p-1.5 border focus:outline-0'
                                    list='locations'
                                    name="location"
                                    required
                                    placeholder='Select or Type...'
                                    onClick={(e) => { setShowDropdown(true); e.stopPropagation() }}
                                />
                                <datalist id='locations'>
                                    <option value="Delhi" />
                                    <option value="Hyderabad" />
                                    <option value="Bengaluru" />
                                    <option value="Gurugram" />
                                    <option value="Noida" />
                                </datalist>
                            </div>
                            <div className='flex flex-col'>
                                <label className='text-2xl max-md:text-xl mb-1' htmlFor="msg">MESSAGE*</label>
                                <textarea className='border max-md:p-1.5 max-md:text-2xl p-3 placeholder:text-white text-4xl focus:outline-0' name="message" id="msg" rows={2} placeholder='[Your Message]' required></textarea>
                            </div>
                            <button disabled={isSubmitting || isPending || qIsPending} className='bg-white py-3 cursor-pointer disabled:opacity-85 mt-6 text-black text-4xl max-md:text-2xl max-md:py-1.5 font-medium'>{(isSubmitting || isPending) ? 'Submitting...' : isSubmitted ? 'Submitted' : 'SUBMIT'}</button>
                        </form>
                    </div>
                </div>
            </section>
            {(isError && error.valiErrors) && (
                <ul className='bg-white w-280.25 max-md:w-full max-md:mx-2.5 max-md:p-1.5 p-3 m-auto mt-10 flex flex-col gap-2'>
                    {error.valiErrors.map((err: any) => (
                        <li className='bg-red-300 text-black px-3 max-md:px-1.5 py-px'>
                            {err.msg}
                        </li>
                    ))}
                </ul>
            )}
            <FAQ />
        </>
    )
}