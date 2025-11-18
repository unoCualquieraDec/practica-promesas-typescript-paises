export type Pais = {
    id: number;
    nombre: string;
    regionId: number;
};

const PAISES: Pais[] = [
    { id: 1, nombre: "España", regionId: 100 },
    { id: 2, nombre: "Francia", regionId: 101 },
    { id: 3, nombre: "Italia", regionId: 101 },
];

export function getPais(id: number): Promise<Pais> {
    return new Promise((resolve, reject) => {
        const latencia = 600 + Math.floor(Math.random() * 800);

        setTimeout(() => {
            const pais = PAISES.find(p => p.id === id);

            if (pais) {
                console.log("[getPais] OK", pais);
                resolve(pais);
            } else {
                reject(new Error(`[getPais] No existe país con id=${id}`));
            }
        }, latencia);
    });
}
