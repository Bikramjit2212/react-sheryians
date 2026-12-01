import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './About.jsx'

createRoot(document.getElementById('root')).render(
    <>
    <About />
    <App />
    <About age='27'name='Roy' location='India'/>
    <App/>
    </>
)
// this is the file which is creating virtual dom
