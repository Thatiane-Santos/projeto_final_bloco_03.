import ListaCategorias from "../../components/categoria/listacategoria/ListaCategoria";

function Home() {
  return (
    <>
      <div className="bg-blue-400 w-full flex justify-center">
        <div className="container grid grid-cols-2 text-black">
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className="text-5xl font-bold">Loja da Thati</h2>
            <p className="flex flex-col items-center justify-center text-2xl font-bold">
              Projeto Final Bloco 03 - Generation.
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1356/1356332.png"
              alt="Imagem Página Home"
              className="w-2/5"
            />
          </div>
        </div>
      </div>
      <ListaCategorias limite={5} />
    </>
  );
}

export default Home;
