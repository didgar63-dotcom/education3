import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(()=>{
    try {
      const raw = localStorage.getItem('didgar_current_user')
      if(raw){
        setUser(JSON.parse(raw))
      }
    } catch(e){ /* ignore */ }
  },[])

  function register(username, password){
    if(!username || !password) return { success:false, message:'نام کاربری و رمز لازم است' }
    if(password.length < 6) return { success:false, message:'گذرواژه باید حداقل 6 کاراکتر باشد' }
    const all = JSON.parse(localStorage.getItem('didgar_users') || '{}')
    if(all[username]) return { success:false, message:'نام کاربری از قبل وجود دارد' }
    // store simple user object (NOT for production)
    all[username] = { password: password, coins: 10, createdAt: Date.now() }
    localStorage.setItem('didgar_users', JSON.stringify(all))
    const user = { username: username, coins: 10 }
    localStorage.setItem('didgar_current_user', JSON.stringify(user))
    setUser(user)
    return { success:true }
  }

  function login(username, password){
    if(!username || !password) return { success:false, message:'نام کاربری و رمز لازم است' }
    const all = JSON.parse(localStorage.getItem('didgar_users') || '{}')
    const entry = all[username]
    if(!entry) return { success:false, message:'نام کاربری یافت نشد' }
    if(entry.password !== password) return { success:false, message:'گذرواژه اشتباه است' }
    const user = { username: username, coins: entry.coins || 0 }
    localStorage.setItem('didgar_current_user', JSON.stringify(user))
    setUser(user)
    return { success:true }
  }

  function logout(){
    localStorage.removeItem('didgar_current_user')
    setUser(null)
    // no server, purely client-side
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }
