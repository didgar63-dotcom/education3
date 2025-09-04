import { useEffect } from 'react'
import { useAuth } from '../src/auth'
import { useRouter } from 'next/router'
import Navbar from '../src/components/Navbar'
export default function Dashboard(){
  const { user, logout } = useAuth()
  const router = useRouter()

  useEffect(()=>{
    if(!user){
      router.replace('/auth/login')
    }
  },[user])

  if(!user) return null

  return (
    <div style={{fontFamily:'Vazirmatn, Arial', minHeight:'100vh', background:'linear-gradient(180deg,#0f172a,#020617)', color:'#e6eef8'}}>
      <Navbar />
      <main style={{maxWidth:900, margin:'40px auto', padding:24}}>
        <h1>داشبورد شخصی</h1>
        <p>خوش آمدی، <strong>{user.username}</strong></p>
        <div style={{marginTop:20, display:'grid', gap:12}}>
          <div style={{background:'rgba(255,255,255,0.02)', padding:12, borderRadius:8}}>
            <h3>دیدگر کوین</h3>
            <p>تعداد کوین: <strong>{user.coins || 0}</strong></p>
          </div>
          <div style={{background:'rgba(255,255,255,0.02)', padding:12, borderRadius:8}}>
            <h3>آمار ساده</h3>
            <p>سوالات حل‌شده: 0</p>
            <p>پیشرفت کلی: 0%</p>
          </div>
          <div style={{display:'flex', gap:10}}>
            <button onClick={()=>logout()} style={{padding:10, borderRadius:8, background:'#ef4444', color:'#fff'}}>خروج</button>
          </div>
        </div>
      </main>
    </div>
  )
}
