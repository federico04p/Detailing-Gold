
import { useState, useEffect } from 'react';
import './App.css'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from 'react-router-dom'



// Componente reutilizable para mostrar un producto
function ProductoCard({ producto }) {
  return (
    <article className="producto-card">
      <div className="producto-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>

      <strong className="producto-precio">
        {producto.precio.toLocaleString('es-AR', {
          style: 'currency',
          currency: 'ARS',
          maximumFractionDigits: 0,
        })}
      </strong>
    </article>
  )
}

// Página con la información de cada producto
function ProductoDetalle({ productos }) {
  const { id } = useParams()
  const navegar = useNavigate()

  const producto = productos.find(
    (producto) => producto.id === Number(id)
  )

  if (!producto) {
    return (
      <main className="detalle">
        <h2>Producto no encontrado</h2>
        <button onClick={() => navegar('/')}>
          Volver al catálogo
        </button>
      </main>
    )
  }

  return (
    <main className="detalle">
      <button onClick={() => navegar('/')}>
        Volver al catálogo
      </button>

      <img src={producto.imagen} alt={producto.nombre} />

      <section>
        <h1>{producto.nombre}</h1>
        <p>{producto.descripcion}</p>
        <strong>
          {producto.precio.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS',
            maximumFractionDigits: 0,
          })}
        </strong>
      </section>
    </main>
  )
}

// Página principal de la tienda
function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://detailing-gold.onrender.com/api/productos')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los productos');
        }
        return respuesta.json();
      })
      .then((datos) => {
        setProductos(datos);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <main className="tienda">
              <header className="encabezado">
                <h1>Detailing Gold</h1>
                <p>Todo para el cuidado de tu auto</p>
              </header>

              <section className="beneficios">
                <div className="beneficio">
                  <span>🚚</span>
                  <h3>Envíos a todo el país</h3>
                  <p>Recibí tus productos donde estés.</p>
                </div>

                <div className="beneficio">
                  <span>🛡️</span>
                  <h3>Calidad garantizada</h3>
                  <p>Productos para cuidar tu vehículo.</p>
                </div>

                <div className="beneficio">
                  <span>💳</span>
                  <h3>Pagos seguros</h3>
                  <p>Comprá con confianza.</p>
                </div>

                <div className="beneficio">
                  <span>💬</span>
                  <h3>Atención personalizada</h3>
                  <p>Te ayudamos a elegir.</p>
                </div>
              </section>

              <section className="catalogo">
                <h2>Productos de Detailing</h2>
{cargando && <p>Cargando productos...</p>}
{error && <p>Error: {error}</p>}
                <div className="productos-grid">
                  {productos.map((producto) => (
                    <div key={producto.id}>
                      <ProductoCard producto={producto} />

                      <Link
                        className="boton-detalle"
                        to={`/producto/${producto.id}`}
                      >
                        Ver detalles
                      </Link>
                    </div>
                  ))}
                </div>
              </section>

              <footer className="pie-pagina">
                <h3>Detailing Gold</h3>
                <p>
                  Todo para el cuidado y la protección de tu vehículo.
                </p>
                <small>
                  © 2026 Detailing Gold - Todos los derechos reservados.
                </small>
              </footer>
            </main>
          }
        />

        <Route
          path="/producto/:id"
          element={<ProductoDetalle productos={productos} />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
