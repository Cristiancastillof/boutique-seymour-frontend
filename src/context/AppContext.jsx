/* oxlint-disable react/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react'
import api, { setApiToken } from '../services/api'

const AppContext = createContext()
const TOKEN_KEY = 'boutique_seymour_token'

const normalizeWine = (wine) => ({
  ...wine,
  image: wine.image || wine.image_url,
  image_url: wine.image_url || wine.image,
  seller: wine.seller || wine.seller_name || 'Boutique Seymour'
})

const getErrorMessage = (error, fallback) =>
  error.response?.data?.error || fallback

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [wines, setWines] = useState([])
  const [favorites, setFavorites] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(true)

  const fetchWines = useCallback(async () => {
    const { data } = await api.get('/wines')
    const normalized = data.map(normalizeWine)
    setWines(normalized)
    return normalized
  }, [])

  const fetchFavorites = useCallback(async () => {
    const { data } = await api.get('/favorites')
    const normalized = data.map(normalizeWine)
    setFavorites(normalized)
    return normalized
  }, [])

  const fetchOrders = useCallback(async () => {
    const { data } = await api.get('/orders')
    setOrders(data)
    return data
  }, [])

  const loadPrivateData = useCallback(async () => {
    await Promise.all([fetchFavorites(), fetchOrders()])
  }, [fetchFavorites, fetchOrders])

  useEffect(() => {
    const initialize = async () => {
      setLoading(true)

      try {
        await fetchWines()
      } catch (error) {
        console.error('No se pudieron cargar los vinos:', error)
      } finally {
        setLoading(false)
      }

      const savedToken = localStorage.getItem(TOKEN_KEY)

      if (!savedToken) {
        setAuthLoading(false)
        return
      }

      try {
        setApiToken(savedToken)
        const { data } = await api.get('/auth/profile')
        setUser(data)
        await loadPrivateData()
      } catch (error) {
        console.error('La sesión guardada ya no es válida:', error)
        localStorage.removeItem(TOKEN_KEY)
        setApiToken(null)
        setUser(null)
      } finally {
        setAuthLoading(false)
      }
    }

    initialize()
  }, [fetchWines, loadPrivateData])

  const persistSession = async (token, nextUser) => {
    localStorage.setItem(TOKEN_KEY, token)
    setApiToken(token)
    setUser(nextUser)
    await loadPrivateData()
  }

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      await persistSession(data.token, data.user)
      return data.user
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No fue posible iniciar sesión'))
    }
  }

  const register = async (newUser) => {
    try {
      const { data } = await api.post('/auth/register', newUser)
      await persistSession(data.token, data.user)
      return data.user
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No fue posible crear la cuenta'))
    }
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setApiToken(null)
    setUser(null)
    setFavorites([])
    setOrders([])
  }

  const requireSession = () => {
    if (!user) {
      throw new Error('Debes iniciar sesión para realizar esta acción')
    }
  }

  const addFavorite = async (wine) => {
    requireSession()

    try {
      await api.post('/favorites', { wine_id: wine.id })
      await fetchFavorites()
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No se pudo guardar el favorito'))
    }
  }

  const removeFavorite = async (wineId) => {
    requireSession()

    try {
      await api.delete(`/favorites/${wineId}`)
      await fetchFavorites()
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No se pudo quitar el favorito'))
    }
  }

  const createWine = async (wineData) => {
    requireSession()

    try {
      const payload = {
        ...wineData,
        year: Number(wineData.year),
        price: Number(wineData.price),
        stock: Number(wineData.stock)
      }

      const { data } = await api.post('/wines', payload)
      await fetchWines()
      return normalizeWine(data.wine)
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No se pudo crear la publicación'))
    }
  }

  const buyWine = async (wineId, quantity = 1) => {
    requireSession()

    try {
      const { data } = await api.post('/orders', {
        items: [
          {
            wine_id: wineId,
            quantity
          }
        ]
      })

      await Promise.all([fetchOrders(), fetchWines()])
      return data.order
    } catch (error) {
      throw new Error(getErrorMessage(error, 'No se pudo crear la orden'))
    }
  }

  const value = {
    user,
    wines,
    favorites,
    orders,
    loading,
    authLoading,
    login,
    register,
    logout,
    addFavorite,
    removeFavorite,
    createWine,
    buyWine,
    refreshWines: fetchWines
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => useContext(AppContext)
