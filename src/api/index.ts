import axios from 'axios'

import type { AuthResponse } from '../models/response/AuthResponse'

const API_URL = 'http://localhost:5001/api'

const $api = axios.create({
  withCredentials: true,
  baseURL: API_URL,
})

$api.interceptors.request.use((config) => {
  const newConfig = { ...config }
  const token = localStorage.getItem('token')
  if (token) {
    newConfig.headers.Authorization = `Bearer ${token}`
  }
  return newConfig
})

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
          console.error('Refresh token is invalid. Re-authentication required.')
          return await Promise.reject(error)
        }

        const response = await $api.get<AuthResponse>('/refresh')
        localStorage.setItem('token', response.data.accessToken)
        // eslint-disable-next-line @typescript-eslint/return-await
        return await $api.request(originalRequest)
      } catch (e) {
        console.warn('Failed to refresh token.', e)
        throw e
      }
    }
    throw error
  },
)

export default $api
