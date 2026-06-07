import { dtMoneyApi } from '@/shared/api/dtmoney'
import { IAuthenticateResponse } from '@/shared/interfaces/http/authenticate-response'
import { FormLoginParams } from '@/screens/Login/LoginForm'
import { FormRegisterParams } from '@/screens/Register/RegisterForm'

export const authenticate = async (
  userData: FormLoginParams
): Promise<IAuthenticateResponse> => {
  const { data } = await dtMoneyApi.post<IAuthenticateResponse>(
    '/auth/login',
    userData
  )

  return data
}

export const register = async (
  userData: FormRegisterParams
): Promise<IAuthenticateResponse> => {
  const { data } = await dtMoneyApi.post<IAuthenticateResponse>(
    '/auth/register',
    userData
  )

  return data
}