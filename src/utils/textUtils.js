const ES_MARCA_DIACRITICA = (caracter) => {
    const codigo = caracter.codePointAt(0);
    return codigo >= 0x300 && codigo <= 0x36f;
};

// Minúsculas y sin tildes (también ñ → n y ü → u), para comparar texto como lo escribe la gente
export const normalizarTexto = (texto = "") =>
    [...String(texto).normalize("NFD")]
        .filter((caracter) => !ES_MARCA_DIACRITICA(caracter))
        .join("")
        .toLowerCase();
