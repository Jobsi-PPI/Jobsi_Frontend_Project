import { useState } from "react";

import { avisarExito, avisarError } from "../../utils/alertasAdmin";

export const useExportarPdf = () => {
    const [exportando, setExportando] = useState(false);

    const exportar = async (generar) => {
        if (exportando) return;

        setExportando(true);
        try {
            await generar();
            avisarExito("PDF generado");
        } catch (error) {
            avisarError(error, "No se pudo generar el PDF");
        } finally {
            setExportando(false);
        }
    };

    return { exportando, exportar };
};
