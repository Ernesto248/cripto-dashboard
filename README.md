### Prueba Técnica: Desarrollo de un Dashboard de Criptomonedas

Requisitos Técnicos
Utiliza Next.js para el esqueleto del proyecto.

Usa React para la construcción de los componentes.

Puedes usar Tailwind CSS o CSS Modules para el estilizado. No es necesario crear un diseño super elaborado, pero sí que sea funcional y limpio.

Para la gestión del estado, puedes usar useState y useEffect o alguna librería de tu preferencia (por ejemplo, Redux o Zustand), pero para este ejercicio, los hooks nativos de React son suficientes.

## Descripción del Proyecto

Vas a construir un dashboard simple que muestre una lista de criptomonedas. La información debe ser obtenida de una API pública.

# Tareas a Realizar

- Configuración del Proyecto:

- Crea un nuevo proyecto de Next.js.

- Instala las dependencias necesarias.

- Consumo de la API:

Usa la API pública de CoinGecko para obtener la lista de criptomonedas. Puedes usar el siguiente endpoint: https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false.

Implementa la lógica para cargar los datos cuando la página se renderice por primera vez. Asegúrate de manejar el estado de carga (loading) y de error (error).

Desarrollo de Componentes:

Crea un componente principal (Dashboard) que muestre la lista de criptomonedas.

Crea un componente reutilizable (CryptoCard) que muestre la información de una sola criptomoneda. Cada tarjeta debe mostrar al menos:

- Nombre

- Símbolo

- Precio actual

- Capitalización de mercado

- Una imagen de la criptomoneda.

## Estilizado y Diseño:

Asegúrate de que la lista de scriptomonedas se vea organizada y sea fácil de leer.

El diseño debe ser responsive, es decir, que se vea bien tanto en dispositivos móviles como en escritorios.

Manejo de Estados y Efectos:

Utiliza los hooks de React (useState, useEffect) de manera apropiada para gestionar los datos de la API y los estados de carga y error.

## Criterios de Evaluación

Evaluaremos tu solución basándonos en los siguientes puntos:

Estructura y Organización del Código: ¿El código es legible, modular y sigue las mejores prácticas de React y Next.js?

Manejo de la Lógica: ¿Se manejan correctamente los estados de carga y error?

Implementación de Componentes: ¿Se crean componentes reutilizables y bien estructurados?

Conocimiento de Next.js: ¿Se utiliza la funcionalidad de Next.js para el enrutamiento y la carga de datos?

Estilizado: ¿El diseño es funcional y el sitio es responsive?

Documentación: No es necesario un documento formal, pero si dejas comentarios en el código que expliquen decisiones complejas o la lógica detrás de ciertas partes, será un plus.
