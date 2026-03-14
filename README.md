# AWOS - Lista de Suministros (Escenario 1)

Proyecto desarrollado para la materia de Programación Web Orientada a Servicios. Soluciona la problemática de gestión de compras semanales para una startup, permitiendo a los empleados agregar insumos a una lista centralizada que se actualiza en tiempo real.

## Arquitectura Elegida
Se implementó la solución utilizando **Server Actions** de Next.js en lugar de una API REST. Esta decisión se basó en que la aplicación es exclusivamente web, no requiere exponer datos a terceros, y Server Actions permite una actualización inmediata de la interfaz (mediante `revalidatePath`) funcionando incluso en navegadores con JavaScript deshabilitado.

## Requisitos Previos
* Node.js (v18 o superior recomendado)
* npm instalado

## Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1. Clonar el repositorio:
   ```bash
   git clone <URL_DE_TU_REPOSITORIO_AQUI>
