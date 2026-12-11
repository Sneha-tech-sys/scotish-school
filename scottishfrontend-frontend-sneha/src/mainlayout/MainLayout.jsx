import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import FloatingElements from '../components/layout/FloatingElements'
import FloatingNews from '../components/layout/FloatingNews'
import { useLocation } from 'react-router-dom'
import { useSettings } from '../hooks/useSettings'
import { useEffect } from 'react'


const MainLayout = ({ children }) => {
   const location = useLocation();
   const isHome = location.pathname === "/";

   const { data } = useSettings();
const settings = data?.data?.settings;

useEffect(() => {
  if (settings?.favicon) {
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      favicon.href = settings.favicon;
    }
  }
}, [settings]);

  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer isHome={isHome} />
      <FloatingElements />
      <FloatingNews />
    </div>
  )
}

export default MainLayout
