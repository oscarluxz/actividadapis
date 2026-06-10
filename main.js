const resultado = document.getElementById("resultado");

document.getElementById("todos").addEventListener("click", async () => {
    try {
        const respuesta = await fetch(
            "https://restcountries.com/v3.1/all?fields=name"
        );

        const datos = await respuesta.json();

        resultado.innerHTML = "<h2>Primeros 20 países</h2>";

        datos
            .sort((a, b) => a.name.common.localeCompare(b.name.common))
            .slice(0, 20)
            .forEach(pais => {
                resultado.innerHTML += `<p>${pais.name.common}</p>`;
            });

    } catch (error) {
        resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        console.error(error);
    }
});

document.getElementById("nombre").addEventListener("click", async () => {
    try {
        const respuesta = await fetch(
            "https://restcountries.com/v3.1/name/colombia"
        );

        const datos = await respuesta.json();
        const pais = datos[0];

        resultado.innerHTML = `
            <div class="tarjeta">
                <h2>${pais.name.common}</h2>
                <p><strong>Capital:</strong> ${pais.capital?.[0]}</p>
                <p><strong>Población:</strong> ${pais.population.toLocaleString()}</p>
                <p><strong>Región:</strong> ${pais.region}</p>
            </div>
        `;
    } catch (error) {
        resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        console.error(error);
    }
});


document.getElementById("region").addEventListener("click", async () => {
    try {
        const respuesta = await fetch(
            "https://restcountries.com/v3.1/region/americas"
        );

        const datos = await respuesta.json();

        resultado.innerHTML = "<h2>Países de América</h2>";

        datos.slice(0, 20).forEach(pais => {
            resultado.innerHTML += `<p>${pais.name.common}</p>`;
        });

    } catch (error) {
        resultado.innerHTML = `<p>Error: ${error.message}</p>`;
        console.error(error);
    }
});