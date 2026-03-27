import  { useEffect, useState } from 'react'
import { useMediaQuery, useTheme } from '@mui/material'


import { useLocation, useNavigate } from 'react-router-dom';

import { MODULOS_ADMIN } from '../../../constants'
import { CustomDrawer, type SidebarModuloType } from './CustomDrawer';

const drawerWidth = 220

export const Sidebar = () => {
  
  const [modulos, setModulos] = useState<SidebarModuloType[]>([])

  const theme = useTheme()
  const navigate = useNavigate();
  const location = useLocation();
  const sm = useMediaQuery(theme.breakpoints.only('sm'))
  const md = useMediaQuery(theme.breakpoints.only('md'))
  const xs = useMediaQuery(theme.breakpoints.only('xs'))


  const [sideMenuOpen, setSideMenuOpen] = useState<boolean>(true)

  const openSideMenu = () => {
    setSideMenuOpen(true)
  }

  const closeSideMenu = () => {
    setSideMenuOpen(false)
  }

  const interpretarModulos = () => {
    setModulos(
      MODULOS_ADMIN.map((modulo: any) => ({
        ...modulo,
        open: true,
      })) ?? []
    )
  }

  const navigateTo = async (url: string) => {
    if (sm || xs || md) {
      closeSideMenu()
    }
    await navigate(url)
  }

  useEffect(() => {
    if (sm || xs || md) {
      closeSideMenu()
    } else {
      openSideMenu()
    }
  }, [sm, xs, md])

  useEffect(() => {
    interpretarModulos()
  }, [])

  return (
    <CustomDrawer
      variant={sm || xs || md ? 'temporary' : 'persistent'}
      open={
        sideMenuOpen &&
        modulos.length > 0 
      }
      onClose={closeSideMenu}
      sx={{
        width: sideMenuOpen ? drawerWidth : `0`,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
        transition: 'all 0.2s ease-out',
      }}
      rutaActual={location.pathname}
      modulos={modulos}
      setModulos={setModulos}
      navigateTo={navigateTo}
    />
  )
}