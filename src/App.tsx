import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { SettingsProvider } from './context/SettingsContext'
import { AdminPage } from './pages/AdminPage'
import { CataloguePage } from './pages/CataloguePage'
import { HomePage } from './pages/HomePage'
import { AboutPage, ContactPage } from './pages/InfoPages'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />}/>
            <Route path="catalogue" element={<CataloguePage />}/>
            <Route path="products/:slug" element={<ProductPage />}/>
            <Route path="about" element={<AboutPage />}/>
            <Route path="contact" element={<ContactPage />}/>
            <Route path="*" element={<NotFoundPage />}/>
          </Route>
          <Route path="admin" element={<AdminPage />}/>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  )
}
