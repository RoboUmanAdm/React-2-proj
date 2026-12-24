import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
import StoreProvider from "./store/ContextStore"

function App() {

  return (
    <StoreProvider>
      <Header/>
      <Main/>
      <Footer/>
    </StoreProvider>
  )
}

export default App