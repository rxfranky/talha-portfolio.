import { useRouteError } from 'react-router'


export default function Error({ statusCode, msg }: { statusCode?: number; msg?: string }) {
    const error: any = useRouteError()

    return (
        <>
            <div className='min-h-screen flex items-center gap-5 flex-col'>
                <p className='text-[250px] max-md:text-[200px] max-md:leading-42.5 mt-60 leading-55 font-bold'>{error?.statusCode || statusCode || 404}</p>
                <p className='text-5xl max-md:text-2xl max-md:w-200 w-280.25 text-center'>{error?.message || msg || 'Something went wrong!'}</p>
            </div>
        </>
    )
}