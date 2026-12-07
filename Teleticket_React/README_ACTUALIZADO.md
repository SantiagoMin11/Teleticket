# Teleticket React - versión actualizada

## Ejecutar
1. Instala Node.js LTS.
2. Abre esta carpeta en Visual Studio Code.
3. Ejecuta `npm install`.
4. Ejecuta `npm start`.

## Cambios de esta entrega
- Carrusel de eventos con avance automático cada 5 segundos, flechas e indicadores.
- Filtros de Inicio, Conciertos, Teatro y Deportes en la navegación y la página principal.
- Temporizador de reserva de 10 minutos al entrar al mapa de asientos.
- El tiempo continúa durante el paso de asientos y pago.
- Al vencer, se vacía la selección y se vuelve a la pantalla de asientos.
- La confirmación valida que la reserva siga vigente.

## Limitación importante
El temporizador y la selección de asientos son locales al navegador. Para reservas reales compartidas entre varios usuarios se necesita backend y base de datos con bloqueo transaccional/expiración de reservas. El pago continúa siendo una simulación académica.


## Navegación con Atrás y Adelante del navegador
Los pasos internos (inicio, evento, asientos, pago y voucher) se guardan en el historial del navegador. Puedes usar las flechas Atrás y Adelante para moverte entre ellos sin salir inmediatamente de Teleticket.

## Ajustes adicionales
- Colombia al Parque: los asientos disponibles se limitan a la zona elegida (Premium, Platino o General); las demás zonas quedan deshabilitadas.
- Inicio de sesión y registro visuales: validan los campos, confirman el acceso y muestran el usuario activo en el encabezado. Es una simulación de frontend; no utiliza servidor ni almacena credenciales.
