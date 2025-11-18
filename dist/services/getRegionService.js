const REGIONES = [
    { id: 100, nombre: "Europa del Sur" },
    { id: 101, nombre: "Europa Occidental" }
];
export function getRegion(id) {
    return new Promise((resolve, reject) => {
        const latencia = 500 + Math.floor(Math.random() * 900);
        setTimeout(() => {
            const region = REGIONES.find(r => r.id === id);
            if (region) {
                console.log("[getRegion] OK", region);
                resolve(region);
            }
            else {
                reject(new Error(`[getRegion] No existe región con id=${id}`));
            }
        }, latencia);
    });
}
