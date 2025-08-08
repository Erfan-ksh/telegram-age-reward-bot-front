// import Header from '../components/Header';
import Nav from '../components/Nav';
import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { UserProvider } from '../context/UserContext';
import { useEffect } from 'react';


const Layout = () => {
  const location = useLocation()


  useEffect(() => {
    // @ts-ignore
    window.Telegram.WebApp.disableVerticalSwipes()
  },[])

  return (
    <UserProvider>
      <div className='relative flex flex-col h-screen select-none bg-gradient-to-r from-purple-300 via-purple-400 to-purple-300'>
        {/* <Header /> */}
        {location.pathname !== "/signup" && <Nav />}
        <Outlet />
        <Toaster position='top-center' toastOptions={{
          classNames: {
            toast: 'bg-white border-2 border-purple-400 text-black text-sm font-extrabold',
          },
        }} />
      </div>
    </UserProvider>
  );
};

export default Layout;
