// app/composables/useApi.ts
export const useApi = () => {
    const config = useRuntimeConfig()
    const baseUrl = config.public.apiBase || 'http://localhost:8000/api'

    const get = async <T>(path: string, options = {}) => {
        return await useFetch<T>(`${baseUrl}${path}`, {
            method: 'GET',
            ...options,
        })
    }

    const post = async <T>(path: string, body: any, options = {}) => {
        return await useFetch<T>(`${baseUrl}${path}`, {
            method: 'POST',
            body,
            ...options,
        })
    }

    const put = async <T>(path: string, body: any, options = {}) => {
        return await useFetch<T>(`${baseUrl}${path}`, {
            method: 'PUT',
            body,
            ...options,
        })
    }

    const del = async <T>(path: string, options = {}) => {
        return await useFetch<T>(`${baseUrl}${path}`, {
            method: 'DELETE',
            ...options,
        })
    }

    return { get, post, put, del }
}
