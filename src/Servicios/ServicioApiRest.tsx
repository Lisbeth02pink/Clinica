import { useEffect, useState } from "react";

type Articulo = {
  codigo: string;
  descripcion: string;
  precio: string;
};

const ARTICULOS_INICIALES: Articulo[] = [
  { codigo: "1", descripcion: "papas", precio: "12.33" },
];

export const ServicioApiRest = () => {
  const [articulos, setArticulos] = useState<Articulo[]>(ARTICULOS_INICIALES);

  useEffect(() => {
    fetch("http://scratchya.com.ar/react/datos.php")
      .then((response) => response.json())
      .then((data: Articulo[]) => {
        setArticulos(data);
      })
      .catch((error) => {
        console.error("Error al consumir API REST con Fetch:", error);
      });
  }, []);

  return (
    <div className="mt-4">
      <h2>Consumo API REST con Fetch</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Código</th>
            <th>Descripción</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {articulos.map((item) => (
            <tr key={item.codigo}>
              <td>{item.codigo}</td>
              <td>{item.descripcion}</td>
              <td>{item.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
