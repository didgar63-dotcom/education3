import Link from 'next/link'
import { useAuth } from '../auth'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <header style={{background:'rgba(255,255,255,0.03)', padding:'12px 0'}}>
      <div style={{maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <img src="/logo.svg" alt="Didgar" style={{height:36}}/>
          <strong>دیدگر</strong>
        </div>
        <nav style={{display:'flex', gap:12}}>
          <Link href="/"><a style={{color:'#cbd5e1'}}>خانه</a></Link>
          <Link href="/dashboard"><a style={{color:'#cbd5e1'}}>داشبورد</a></Link>
          {!user ? (
            <>
              <Link href="/auth/login"><a style={{color:'#7c3aed'}}>ورود</a></Link>
              <Link href="/auth/register"><a style={{color:'#7c3aed'}}>ثبت‌نام</a></Link>
            </>
          ) : (
            <button onClick={()=>logout()} style={{background:'transparent', border:'1px solid rgba(255,255,255,0.06)', padding:'6px 10px', borderRadius:8, color:'#fff'}}>خروج</button>
          )}
        </nav>
      </div>
    </header>
  )
}
