import axios, { type InternalAxiosRequestConfig } from 'axios'

import type { AuthResponse } from '../models/response/AuthResponse'

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL
const BE_API_URL = import.meta.env.VITE_BE_API_URL

const authInterceptor = (config: InternalAxiosRequestConfig) => {
  const newConfig = { ...config }
  const token = localStorage.getItem('token')
  if (token) {
    newConfig.headers.Authorization = `Bearer ${token}`
  }
  return newConfig
}

const $api = axios.create({
  withCredentials: true,
  baseURL: AUTH_API_URL,
})

$api.interceptors.request.use(authInterceptor)

$api.interceptors.response.use(
  (config) => config,
  async (error) => {
    const originalRequest = error.config
    if (
      error.response.status === 401 &&
      error.config &&
      !originalRequest.isRetry
    ) {
      originalRequest.isRetry = true
      try {
        if (originalRequest.url === '/refresh') {
          return await Promise.reject(error)
        }

        const response = await $api.get<AuthResponse>('/refresh')
        localStorage.setItem('token', response.data.accessToken)
        // return await $api.request(originalRequest)
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Failed to refresh token.', e)
        localStorage.removeItem('token')
        throw e
      }
    }
    throw error
  },
)

export const $mainApi = axios.create({
  baseURL: BE_API_URL,
})

$mainApi.interceptors.request.use(authInterceptor)

export default $api
