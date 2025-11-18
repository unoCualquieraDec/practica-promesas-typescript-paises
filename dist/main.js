var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a, _b, _c;
import { getPais } from "./services/getPaisService";
import { getRegion } from "./services/getRegionService";
const logBox = document.getElementById("log");
const out = (msg) => {
    console.log(msg);
    logBox.textContent += msg + "\n";
};
// =========================
// EJERCICIO 1 → async/await
// =========================
function ejercicio1(id) {
    return __awaiter(this, void 0, void 0, function* () {
        logBox.textContent = "";
        console.clear();
        out(`Ej1: buscando país y región (async/await) id=${id}...`);
        try {
            const pais = yield getPais(id);
            const region = yield getRegion(pais.regionId);
            out(`Ej1: país = ${pais.nombre} | región = ${region.nombre}`);
        }
        catch (err) {
            out(`Ej1: ERROR -> ${err.message}`);
        }
    });
}
// =========================
// EJERCICIO 2 → then/catch
// =========================
function ejercicio2(id) {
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
        out(`Ej2: ERROR -> ${err.message}`);
    });
}
// =========================
// EJERCICIO 3 → Promise.all
// =========================
function ejercicio3(id) {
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
        out(`Ej3: ERROR -> ${err.message}`);
    });
}
// Botones
(_a = document.getElementById("btnAsync")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
    ejercicio1(1);
    ejercicio1(999);
});
(_b = document.getElementById("btnThen")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
    ejercicio2(2);
    ejercicio2(123);
});
(_c = document.getElementById("btnAll")) === null || _c === void 0 ? void 0 : _c.addEventListener("click", () => {
    ejercicio3(1);
    ejercicio3(999);
});
