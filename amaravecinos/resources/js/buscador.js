document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("buscadorNoticias");
    const articulos = document.querySelectorAll("article");

    input.addEventListener("input", () => {
        const filtro = input.value.toLowerCase();
    
        articulos.forEach((articulo) => {
            const parrafos = articulo.querySelectorAll("p");
            const titulos = articulo.querySelectorAll("h2");
    
            const texto = [...parrafos, ...titulos]
                .map(el => el.textContent)
                .join(" ")
                .toLowerCase();
    
            const visible = texto.includes(filtro);
            articulo.style.display = visible ? "block" : "none";
        });
    });
});  