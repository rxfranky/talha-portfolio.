import { MdArrowOutward } from "react-icons/md";
import { NavLink } from "react-router";


export default function hambergerCompo({ text }: { text: string }) {
    return (
        <>
            <div className="flex justify-between items-center">
                <span className="text-4xl font-light ml-3 tracking-tighter">{text}</span>
                <MdArrowOutward className="size-13.5" />
            </div>
        </>
    )
}