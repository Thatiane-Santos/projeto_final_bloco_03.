function Footer() {
  let data = new Date().getFullYear();

  return (
    <>
      <div className="w-full flex justify-center py-4 bg-blue-600 text-black">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">Loja da Thati | Copyright: {data}</p>
          <div className="flex gap-2">
            <span className="text-black font-bold">
              Feito com 💖 por Thatiane Santos
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
