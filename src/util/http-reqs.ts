import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient()

export async function wakeServer() {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/wakeServer`)

    let data;
    if (response.headers.get('Content-Type')?.includes('application/json')) {
        data = await response.json()
    }

    if (!response.ok) {
        const err = new Error('Something went wrong!?') as Error & { statusCode: number }
        err.statusCode = response.status
        throw err
    }
    return data
}

export async function postContactForm(formData: any) {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/postContactForm`, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
            'Content-Type': 'application/json'
        }
    })

    let data
    if (response.headers.get('Content-Type')?.includes('application/json')) {
        data = await response.json()
    }

    if (!response.ok) {
        const err = new Error(data?.msg ?? ((!data?.valiErrors && !data?.msg) ? 'Something went wrong!' : '')) as Error & {
            statusCode: number;
            valiErrors: any[]
        }
        err.statusCode = response.status
        if (data?.valiErrors) err.valiErrors = data?.errors
        throw err
    }
    return data
}