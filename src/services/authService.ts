import { type AxiosResponse } from 'axios'

import type { AuthResponse } from '@/models/response/AuthResponse'
import $api from '@/api'

export const login = async (
  email: string,
  password: string,
): Promise<AxiosResponse<AuthResponse>> => {
  return $api.post('/login', { email, password })
}

export const registration = async (
  email: string,
  password: string,
  firstName: string,
  lastName: string,
): Promise<AxiosResponse<AuthResponse>> => {
  return $api.post('/registration', { email, password, firstName, lastName })
}

export const logout = async (): Promise<void> => {
  $api.post('/logout')
  return
}

export const refresh = async () => {
  return $api.get('/refresh')
}
