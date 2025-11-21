import { useEffect, useState } from "react";
import adapterFetch from "alova/fetch";
import { createAlova } from "alova";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export const ServicioAlova1 = () => {
  const [articulos, setArticulos] = useState<Todo[]>([]);

  // Instancia de Alova con adapterFetch, como en la diapositiva
  const alovaInstance = createAlova({
    requestAdapter: adapterFetch(),
  });

  useEffect(() => {
    alovaInstance
      .Get("https://jsonplaceholder.typicode.com/todos")
      .send()
      .then((response) =>
        (response as Response).json() as Promise<Todo[]>
      )
      .then((todos: Todo[]) => {
        setArticulos(todos);
        console.log(todos);
      })
      .catch((error) => {
        console.error("Error al consumir API con Alova:", error);
      });
  }, []);

  return (
    <div className="mt-4">
      <h2>Alova – Petición GET</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Id</th>
            <th>Título</th>
            <th>Completado</th>
          </tr>
        </thead>
        <tbody>
          {articulos.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.completed ? "Sí" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
