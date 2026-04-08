import {BrowserRouter, Route, Routes} from 'react-router'
import Header from './components/Header'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import NotFound from './components/NotFound'
const App = () => (
  <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" component={<Home />} />
      <Route path="/about" component={<About />} />
      <Route path="/contact" component={<Contact />} />
      <Route path="*" component={<NotFound />} />
    </Routes>
  </BrowserRouter>
)

export default App
