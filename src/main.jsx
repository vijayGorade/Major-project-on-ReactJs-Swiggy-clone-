import { createRoot } from 'react-dom/client'
import './all.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import myStore from './store/mystore.jsx'
import { Provider } from 'react-redux'
createRoot(document.getElementById('root')).render(
    <Provider store={myStore}>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </Provider>
)
