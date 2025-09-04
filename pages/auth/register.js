import { useState } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '../../src/auth'
import Link from 'next/link'
export default function Register(){
  const router = useRouter()
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    const ok = register(username.trim(), password)
    if(ok.success){
      router.push('/dashboard')
    } else {
      setError(ok.message)
    }
  }

  return (
    <div style={{fontFamily:'Vazirmatn, Arial', minHeight:'100vh', background:'linear-gradient(180deg,#0f172a,#020617)', color:'#e6eef8'}}>
      <div style={{maxWidth:640, margin:'60px auto', padding:24}}>
        <h2>ثبت‌نام</h2>
        <form onSubmit={handleSubmit} style={{marginTop:16, display:'grid', gap:12}}>
          <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="نام کاربری (مثال: ali@example.com یا ali)" style={inputStyle} required />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="گذرواژه (حداقل 6 کاراکتر)" style={inputStyle} required />
          <button style={buttonStyle}>ایجاد حساب</button>
          {error && <div style={{color:'#ff9aa2'}}>{error}</div>}
        </form>
        <p style={{marginTop:12}}>قبلاً ثبت‌نام کردی؟ <Link href="/auth/login"><a style={{color:'#7c3aed'}}>وارد شو</a></Link></p>
      </div>
    </div>
  )
}

const inputStyle = { padding:12, borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', background:'rgba(255,255,255,0.02)', color:'#fff' }
const buttonStyle = { padding:12, borderRadius:8, background:'#7c3aed', color:'#fff', border:'none' }
