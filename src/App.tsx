
import { ServicioApiRest } from './Servicios/ServicioApiRest'
import { ServicioAxiosGet } from './Servicios/ServicioAxiosGet'
import { ServicioAlova1 } from './Servicios/ServicioAlova1'
import './App.css'

function App() {

  return (
     <div className="App container mt-4">
      <h1 className="mb-4 text-center">
        Servicios en React: Fetch API, Axios y Alova
      </h1>

      <ServicioApiRest />

      <hr />

      <ServicioAxiosGet />

      <hr />

      <ServicioAlova1 />
    </div>
  )
}

export default App
