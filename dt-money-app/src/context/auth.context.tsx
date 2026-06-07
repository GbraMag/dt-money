import { FormLoginParams } from '@/screens/Login/LoginForm'
import { FormRegisterParams } from '@/screens/Register/RegisterForm'
import { IAuthenticateResponse } from '@/shared/interfaces/http/authenticate-response'
import * as AuthService from '@/shared/services/dtMoney/auth.service'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  FC,
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

type AuthContextType = {
  user: IAuthenticateResponse['user'] | null
  token: string | null
  isLoading: boolean
  handleAuthenticate: (userData: FormLoginParams) => Promise<void>
  handleRegister: (userData: FormRegisterParams) => Promise<void>
  handleLogout: () => Promise<void>
}

export const AuthContext = createContext({} as AuthContextType)

export const AuthContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const [user, setUser] =
    useState<IAuthenticateResponse['user'] | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleAuthenticate = async (userData: FormLoginParams) => {
    const response = await AuthService.authenticate(userData)

    setUser(response.user)
    setToken(response.token)

    await AsyncStorage.setItem(
      'dt-money-user',
      JSON.stringify(response)
    )
  }

  const handleRegister = async (userData: FormRegisterParams) => {
    const response = await AuthService.register(userData)

    setUser(response.user)
    setToken(response.token)

    await AsyncStorage.setItem(
      'dt-money-user',
      JSON.stringify(response)
    )
  }

  const handleLogout = async () => {
    setUser(null)
    setToken(null)

    await AsyncStorage.removeItem('dt-money-user')
  }

  const loadUserStorageData = async () => {
    try {
      const userStorageData =
        await AsyncStorage.getItem('dt-money-user')

      if (userStorageData) {
        const response = JSON.parse(
          userStorageData
        ) as IAuthenticateResponse

        setUser(response.user)
        setToken(response.token)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadUserStorageData()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        handleAuthenticate,
        handleRegister,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => {
  const context = useContext(AuthContext)

  return context
}