/* Ejercicio 1:
Crea y exporta un arreglo inicial con seis materiales, distribuidos entre al menos tres categorías. Cada objeto
deberá contener:
{
}
  id: "mat-01",
  nombre: "Retazos de madera balsa",
  descripcion: "Piezas pequeñas para estructuras ligeras",
  categoria: "Madera",
  ubicacion: "Estante B",
  reservado: false
Los identificadores deberán ser únicos y mantenerse estables. 

*/ 
export const categorias = ["Carton", "Madera", "Tela", "Plastico"];
 
export const materialesIniciales = [
  {
    id: "mat-01",
    nombre: "Retazos de madera balsa",
    descripcion: "Piezas pequeñas para estructuras ligeras",
    categoria: "Madera",
    ubicacion: "Estante B",
    reservado: false
  },
  {
    id: "mat-02",
    nombre: "Carton corrugado",
    descripcion: "Laminas medianas para bases y muros",
    categoria: "Carton",
    ubicacion: "Estante A",
    reservado: false
  },
  {
    id: "mat-03",
    nombre: "Cartulina gris",
    descripcion: "Hojas rigidas para fachadas y detalles",
    categoria: "Carton",
    ubicacion: "Estante A",
    reservado: false
  },
  {
    id: "mat-04",
    nombre: "Retazos de fieltro",
    descripcion: "Trozos de colores para simular areas verdes",
    categoria: "Tela",
    ubicacion: "Caja 3",
    reservado: false
  },
  {
    id: "mat-05",
    nombre: "Botellas de PET",
    descripcion: "Botellas limpias para cortar y moldear",
    categoria: "Plastico",
    ubicacion: "Contenedor 1",
    reservado: false
  },
  {
    id: "mat-06",
    nombre: "Palitos de madera",
    descripcion: "Palitos de paleta para barandales y cercas",
    categoria: "Madera",
    ubicacion: "Estante C",
    reservado: false
  }
];