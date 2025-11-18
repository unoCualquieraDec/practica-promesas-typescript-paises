import { getPais } from "./services/getPaisService";
import { getRegion } from "./services/getRegionService";

const logBox = document.getElementById("log") as HTMLDivElement;

const out = (msg: string) => {
    console.log(msg);
    logBox.textContent += msg + "\n";
};

// =========================
// EJERCICIO 1 → async/await
// =========================
async function ejercicio1(id: number) {
    logBox.textContent = "";
    console.clear();
    out(`Ej1: buscando país y región (async/await) id=${id}...`);

    try {
        const pais = await getPais(id);
        const region = await getRegion(pais.regionId);

        out(`Ej1: país = ${pais.nombre} | región = ${region.nombre}`);
    } catch (err) {
        out(`Ej1: ERROR -> ${(err as Error).message}`);
    }
}

// =========================
// EJERCICIO 2 → then/catch
// =========================
function ejercicio2(id: number) {
    logBox.textContent = "";
    console.clear();
    out(`Ej2: buscando país y región (.then/.catch) id=${id}...`);

    getPais(id)
        .then(pais => {
            return getRegion(pais.regionId).then(region => {
                out(`Ej2: país = ${pais.nombre} | región = ${region.nombre}`);
            });
        })
        .catch(err => {
            out(`Ej2: ERROR -> ${(err as Error).message}`);
        });
}

// =========================
// EJERCICIO 3 → Promise.all
// =========================
function ejercicio3(id: number) {
    logBox.textContent = "";
    console.clear();
    out(`Ej3: buscando país y región (Promise.all) id=${id}...`);

    getPais(id)
        .then(pais => {
            return Promise.all([Promise.resolve(pais), getRegion(pais.regionId)]);
        })
        .then(([pais, region]) => {
            out(`Ej3: país = ${pais.nombre} | región = ${region.nombre}`);
        })
        .catch(err => {
            out(`Ej3: ERROR -> ${(err as Error).message}`);
        });
}

// Botones
document.getElementById("btnAsync")?.addEventListener("click", () => {
    ejercicio1(1);
    ejercicio1(999);
});

document.getElementById("btnThen")?.addEventListener("click", () => {
    ejercicio2(2);
    ejercicio2(123);
});

document.getElementById("btnAll")?.addEventListener("click", () => {
    ejercicio3(1);
    ejercicio3(999);
});
