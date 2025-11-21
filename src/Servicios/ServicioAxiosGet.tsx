import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";

type Post = {
  id: number;
  title: string;
  body: string;
};

const POST_INICIAL: Post = {
  id: 1,
  title: "Título de ejemplo",
  body: "Contenido de ejemplo",
};

export const ServicioAxiosGet = () => {
  const [list, setList] = useState<Post[]>([POST_INICIAL]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get<Post[]>(
          "https://jsonplaceholder.typicode.com/posts"
        );
        setList(data);
        console.log(data);
      } catch (error) {
        const err = error as AxiosError;
        console.error("Error al consumir API con Axios:", err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="mt-4">
      <h2>Axios – GET de Posts</h2>

      {list.map((item) => (
        <div key={item.id} className="mb-3">
          <h5>
            {item.id}. {item.title}
          </h5>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
};
