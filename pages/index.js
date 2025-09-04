import Link from 'next/link'
import { useAuth } from '../src/auth'
import Navbar from '../src/components/Navbar'
export default function Home(){
  const { user } = useAuth();
  return (
    <div style={{fontFamily: 'Vazirmatn, Arial, sans-serif', background: 'linear-gradient(180deg,#0f172a,#020617)', minHeight: '100vh', color: '#e6eef8'}}>
      <Navbar />
      <main style={{maxWidth:900, margin:'40px auto', padding:24}}>
        <h1 style={{fontSize:32, marginBottom:8}}>دیدگر — MVP با ورود و داشبورد</h1>
        <p style={{color:'#cbd5e1'}}>نسخهٔ پیشرفته‌تر: ورود/ثبت‌نام کلاینتی و داشبورد محافظت‌شده.</p>
        <div style={{marginTop:20, display: 'flex', gap:12}}>
          {!user ? (
            <>
              <Link href="/auth/register"><a style={buttonStyle}>ثبت‌نام</a></Link>
              <Link href="/auth/login"><a style={outlineStyle}>ورود</a></Link>
            </>
          ) : (
            <Link href="/dashboard"><a style={buttonStyle}>رفتن به داشبورد</a></Link>
          )}
        </div>
        <section style={{marginTop:30, background:'rgba(255,255,255,0.02)', padding:16, borderRadius:12}}>
          <h3>امکانات این نسخه</h3>
          <ul>
            <li>• ثبت‌نام و ورود (محلی، در localStorage)</li>
            <li>• داشبورد محافظت‌شده (Redirect اگر وارد نشده باشید)</li>
            <li>• جزییات امتیاز و دیدگر‌کوین نمونه</li>
            <li>• ساختار آماده برای اتصال به بک‌اند واقعی در آینده</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

const buttonStyle = { display:'inline-block', padding:'10px 16px', background:'#7c3aed', color:'#fff', borderRadius:10, textDecoration:'none' }
const outlineStyle = { display:'inline-block', padding:'10px 16px', background:'transparent', color:'#cbd5e1', border:'1px solid rgba(255,255,255,0.08)', borderRadius:10, textDecoration:'none' }
