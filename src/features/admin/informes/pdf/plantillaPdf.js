import { format } from "date-fns";
import { es } from "date-fns/locale";

import { cargarLogo } from "./cargarLogo";
import { COLORES, MARGEN, ALTO_BANDA, MARGEN_INFERIOR } from "./pdfTema";

// La fuente integrada de jsPDF solo dibuja Latin-1: se descartan emojis y símbolos para que no salgan ilegibles
const TIPOGRAFICOS = new Set([0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2026]);

const esDibujable = (caracter) => {
    const codigo = caracter.codePointAt(0);
    return (codigo >= 0x20 && codigo <= 0x7e) || (codigo >= 0xa0 && codigo <= 0xff) || TIPOGRAFICOS.has(codigo);
};

// Saltos de línea y tabulaciones (códigos < 0x20) pasan a espacio y los espacios repetidos se colapsan
const aEspacio = (caracter) => (caracter.codePointAt(0) < 0x20 ? " " : caracter);

const limpiar = (texto) =>
    [...String(texto ?? "")]
        .map(aEspacio)
        .filter(esDibujable)
        .join("")
        .split(" ")
        .filter(Boolean)
        .join(" ");

const ANCHO_ETIQUETA_METADATO = 36;
const INTERLINEADO = 4.6;
const ALTO_FILA_BARRAS = 8;

// Las tablas cortas se mantienen enteras en una página; las largas fluyen y repiten el encabezado
const ALTO_FILA_TABLA = 8;
const FILAS_TABLA_CORTA = 12;
const altoTabla = (filas) => (filas + 1) * ALTO_FILA_TABLA;

// Las librerías pesan bastante: se cargan al exportar, no al abrir el panel
export const crearInforme = async ({ titulo, descripcion, admin, filtros = [], orientacion = "portrait" }) => {
    const [{ jsPDF }, { autoTable }, logo] = await Promise.all([import("jspdf"), import("jspdf-autotable"), cargarLogo()]);

    const doc = new jsPDF({ orientation: orientacion, unit: "mm", format: "a4" });
    const ancho = doc.internal.pageSize.getWidth();
    const alto = doc.internal.pageSize.getHeight();
    const anchoUtil = ancho - MARGEN * 2;
    const topeContenido = ALTO_BANDA + 8;
    const limiteInferior = alto - MARGEN_INFERIOR;
    const generadoEn = new Date();
    const nombreAdmin = admin?.nombre ? `${admin.nombre} (${admin.email})` : (admin?.email ?? "—");

    doc.setProperties({ title: limpiar(titulo), author: limpiar(admin?.nombre ?? "Jobsi"), creator: "Jobsi" });

    let y = topeContenido;

    const asegurarEspacio = (necesario) => {
        if (y + necesario <= limiteInferior) return;
        doc.addPage();
        y = topeContenido;
    };

    const dibujarEncabezadoDePagina1 = () => {
        doc.setFont("helvetica", "normal").setFontSize(11).setTextColor(...COLORES.suave);
        doc.text(limpiar(descripcion), MARGEN, y + 2);
        y += 8;

        doc.setFontSize(9);
        const filas = [
            ["Generado el", format(generadoEn, "d 'de' MMMM 'de' yyyy, h:mm a", { locale: es })],
            ["Generado por", nombreAdmin],
            ["Filtros aplicados", filtros.length > 0 ? filtros.join(" · ") : "Sin filtros"],
        ].map(([etiqueta, valor]) => ({
            etiqueta,
            lineas: doc.splitTextToSize(limpiar(valor), anchoUtil - ANCHO_ETIQUETA_METADATO - 10),
        }));

        const altoCaja = 8 + filas.reduce((suma, fila) => suma + fila.lineas.length * INTERLINEADO, 0) + (filas.length - 1) * 1.5;
        doc.setFillColor(...COLORES.fondo).roundedRect(MARGEN, y, anchoUtil, altoCaja, 2.5, 2.5, "F");

        let cursor = y + 6;
        filas.forEach(({ etiqueta, lineas }) => {
            doc.setFont("helvetica", "bold").setTextColor(...COLORES.azul);
            doc.text(etiqueta, MARGEN + 5, cursor);
            doc.setFont("helvetica", "normal").setTextColor(...COLORES.texto);
            doc.text(lineas, MARGEN + 5 + ANCHO_ETIQUETA_METADATO, cursor);
            cursor += lineas.length * INTERLINEADO + 1.5;
        });

        y += altoCaja + 8;
    };

    const dibujarBanda = () => {
        doc.setFillColor(...COLORES.azul).rect(0, 0, ancho, ALTO_BANDA, "F");
        doc.setFillColor(...COLORES.amarillo).rect(0, ALTO_BANDA, ancho, 1.2, "F");

        const altoLogo = ALTO_BANDA - 4;
        doc.addImage(logo.dataUrl, "PNG", MARGEN - 3, 2, (altoLogo * logo.ancho) / logo.alto, altoLogo);

        doc.setFont("helvetica", "bold").setFontSize(15).setTextColor(...COLORES.blanco);
        doc.text(limpiar(titulo), ancho - MARGEN, 11.5, { align: "right" });
        doc.setFont("helvetica", "normal").setFontSize(8.5).setTextColor(...COLORES.amarillo);
        doc.text("PANEL DE ADMINISTRACIÓN", ancho - MARGEN, 17.5, { align: "right" });
    };

    const dibujarPie = (pagina, total) => {
        doc.setDrawColor(...COLORES.linea).setLineWidth(0.2).line(MARGEN, alto - 12, ancho - MARGEN, alto - 12);
        doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(...COLORES.suave);
        doc.text("Jobsi · Informe de administración", MARGEN, alto - 7.5);
        doc.text(`Página ${pagina} de ${total}`, ancho - MARGEN, alto - 7.5, { align: "right" });
    };

    dibujarEncabezadoDePagina1();

    return {
        // filasTabla: si la sección va seguida de una tabla corta, se reserva su espacio para no dejar el título huérfano
        agregarSeccion(texto, filasTabla = 0) {
            const reserva = filasTabla > 0 && filasTabla <= FILAS_TABLA_CORTA ? altoTabla(filasTabla) : 0;
            asegurarEspacio(16 + reserva);
            doc.setFillColor(...COLORES.amarillo).rect(MARGEN, y - 0.5, 1.6, 6.5, "F");
            doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...COLORES.azul);
            doc.text(limpiar(texto), MARGEN + 4.5, y + 4.5);
            y += 11;
        },

        agregarTarjetas(tarjetas) {
            const separacion = 4;
            const altoTarjeta = 20;
            const anchoTarjeta = (anchoUtil - separacion * (tarjetas.length - 1)) / tarjetas.length;

            asegurarEspacio(altoTarjeta + 6);
            tarjetas.forEach(({ valor, etiqueta }, i) => {
                const x = MARGEN + i * (anchoTarjeta + separacion);
                doc.setFillColor(...COLORES.fondo).roundedRect(x, y, anchoTarjeta, altoTarjeta, 2.5, 2.5, "F");
                doc.setFont("helvetica", "bold").setFontSize(16).setTextColor(...COLORES.azul);
                doc.text(limpiar(valor), x + 4, y + 9.5);
                doc.setFont("helvetica", "normal").setFontSize(8.5).setTextColor(...COLORES.suave);
                doc.text(limpiar(etiqueta), x + 4, y + 15.5);
            });
            y += altoTarjeta + 6;
        },

        agregarBarras(datos) {
            const anchoEtiqueta = 40;
            const anchoValor = 34;
            const xBarra = MARGEN + anchoEtiqueta;
            const anchoBarra = anchoUtil - anchoEtiqueta - anchoValor;
            const maximo = Math.max(...datos.map((dato) => dato.valor), 0);

            datos.forEach(({ etiqueta, valor, color, detalle }) => {
                asegurarEspacio(ALTO_FILA_BARRAS);
                doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(...COLORES.texto);
                doc.text(limpiar(etiqueta), MARGEN, y + 5);

                doc.setFillColor(...COLORES.fondo).roundedRect(xBarra, y + 1.8, anchoBarra, 4.4, 2.2, 2.2, "F");
                if (valor > 0 && maximo > 0) {
                    const relleno = Math.max((valor / maximo) * anchoBarra, 4.4);
                    doc.setFillColor(...color).roundedRect(xBarra, y + 1.8, relleno, 4.4, 2.2, 2.2, "F");
                }

                doc.setFont("helvetica", "bold").setTextColor(...COLORES.texto);
                doc.text(limpiar(detalle), ancho - MARGEN, y + 5, { align: "right" });
                y += ALTO_FILA_BARRAS;
            });
            y += 6;
        },

        agregarTabla({ columnas, filas }) {
            if (filas.length <= FILAS_TABLA_CORTA) asegurarEspacio(altoTabla(filas.length));

            autoTable(doc, {
                startY: y,
                margin: { top: topeContenido, bottom: MARGEN_INFERIOR, left: MARGEN, right: MARGEN },
                head: [columnas.map((columna) => columna.encabezado)],
                body: filas.map((fila) => fila.map(limpiar)),
                showHead: "everyPage",
                rowPageBreak: "avoid",
                styles: { font: "helvetica", fontSize: 8.5, cellPadding: 2.2, textColor: COLORES.texto, overflow: "linebreak" },
                headStyles: { fillColor: COLORES.azul, textColor: COLORES.blanco, fontStyle: "bold" },
                alternateRowStyles: { fillColor: COLORES.zebra },
                columnStyles: Object.fromEntries(
                    columnas.map((columna, i) => [i, { cellWidth: columna.ancho ?? "auto", halign: columna.alineacion ?? "left" }]),
                ),
                didParseCell: ({ section, column, cell }) => {
                    // columnStyles no alcanza al encabezado: sin esto el título queda a la izquierda de valores alineados a la derecha
                    if (section === "head") cell.styles.halign = columnas[column.index].alineacion ?? "left";
                    if (section !== "body") return;
                    const color = columnas[column.index].color?.(cell.raw);
                    if (!color) return;
                    cell.styles.textColor = color;
                    cell.styles.fontStyle = "bold";
                },
            });
            y = doc.lastAutoTable.finalY + 8;
        },

        agregarNota(texto) {
            doc.setFont("helvetica", "italic").setFontSize(8.5).setTextColor(...COLORES.suave);
            const lineas = doc.splitTextToSize(limpiar(texto), anchoUtil);
            asegurarEspacio(lineas.length * 4 + 2);
            doc.text(lineas, MARGEN, y);
            y += lineas.length * 4 + 2;
        },

        guardar(nombreBase) {
            const paginas = doc.getNumberOfPages();
            for (let pagina = 1; pagina <= paginas; pagina++) {
                doc.setPage(pagina);
                dibujarBanda();
                dibujarPie(pagina, paginas);
            }
            doc.save(`${nombreBase}-${format(generadoEn, "yyyy-MM-dd")}.pdf`);
        },
    };
};
