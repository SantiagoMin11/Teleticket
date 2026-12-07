TELETICKET - PROTOTIPO DE REDISENO

Este proyecto esta hecho con React y CSS.

Conceptos utilizados:
- Componentes
- Props
- useState
- useEffect
- Funciones y eventos onClick / onChange
- Condiciones y ciclos map / Array.from

No utiliza React Router ni librerias adicionales para navegar.
La navegacion entre pantallas se controla con useState en App.js.

COMO EJECUTAR
1. Abrir esta carpeta en Visual Studio Code.
2. Abrir la terminal dentro de la carpeta.
3. Ejecutar: npm install
4. Ejecutar: npm start

IMAGENES
Agregar las imagenes dentro de public/img con estos nombres:
- pitbull.jpg
- colombia-parque.jpg
- dance-fest.jpg
- karol-g.jpg
- stand-up.jpg
- futbol.jpg

FUNCIONAMIENTO
- Haz clic en una tarjeta de evento para abrir su informacion.
- Elige el tipo de entrada y la cantidad en la pantalla del evento.
- En el evento de Karol G, el mapa de asientos muestra unicamente la zona
  seleccionada previamente: Premium, Platino o General.
- Selecciona los asientos, completa los datos de demostracion y revisa el voucher.
- El boton Mis entradas muestra la ultima compra realizada en esta demostracion.
