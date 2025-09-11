import { useEffect, useState } from "react";
import { consultar } from "../../../services/Service";
import CardCategoria from "../cardcategoria/CardCategoria";
import type Categoria from "../../../models/Categoria";

function ListaCategorias(props: { limite?: number }) {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function consultarCategorias() {
  try {
    setIsLoading(true)
    await consultar("/categoria", setCategorias);
    console.log("Categorias recebidas:", categorias); // aqui você vai ver depois do set
  } catch (error: any) {
    console.error("Erro ao consultar categorias:", error);
  } finally{setIsLoading(false)}
}

  useEffect(() => {
    consultarCategorias();
  }, []);

  return (
    <>
    {isLoading && (<div className="flex justify-center my-8"><img src="https://www.wpfaster.org/wp-content/uploads/2013/06/loading-gif.gif" alt="Carregando..." width={70} /></div>)}
      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          <div
            className="grid grid-cols-1 md:grid-cols-2
                                    lg:grid-cols-3 gap-8"
          >
            {categorias.map((categoria, index) => {
              if (props.limite && index < props.limite) {
                return (
                  <CardCategoria key={categoria.id} categoria={categoria} />
                );
              }
              if (!props.limite) {
                return (
                  <CardCategoria key={categoria.id} categoria={categoria} />
                );
              }
            })}
          </div>
        </div>
      </div>
    </>
  );
}
export default ListaCategorias;
