# Gestor de estacionamiento

Panel de demostración para gestionar plazas de estacionamiento, accesos de huéspedes y ocupación horaria. Los datos se mantienen en memoria y se inicializan con valores simulados.

## Funcionalidades

- Pantalla de acceso y recuperación de contraseña en modo prototipo. No valida credenciales, no envía correos y no debe usarse como control de acceso en producción.
- Historial de alertas pasadas y pendientes, con filtros, búsqueda y vista de los últimos registros en el panel principal.
- Consulta en tiempo real de plazas disponibles, ocupadas y deshabilitadas. No se realizan reservas; las plazas libres se pueden deshabilitar y volver a habilitar.
- Consulta de huéspedes por nombre o patente, con su número de habitación y patente registrada cuando corresponda. El registro manual muestra las plazas disponibles y, si se ingresa una patente, requiere que el operador seleccione la plaza ocupada; sin patente solo registra al huésped. La llave de habitación se gestiona independientemente del vehículo.
- Acceso vehicular sujeto a disponibilidad: al agotarse las plazas libres, el portón rechaza el ingreso y registra el intento sin afectar la llave de habitación.
- Los ingresos automáticos ocupan la primera plaza libre; en los registros manuales el operador selecciona la plaza. No se reservan ni asignan plazas por huésped.
- Alarmas modales por cinco aproximaciones consecutivas con llave inactiva o por eventos reportados por la cámara ML (segundo vehículo no identificado o ingreso peatonal). Un ingreso vehicular autorizado reinicia el conteo de llaves inactivas.
- Silenciamiento manual hasta reactivación para excepciones autorizadas, como trabajos que requieran ingreso a pie. Durante el silencio no se muestran ventanas ni avisos emergentes; los eventos se siguen registrando en bitácora.
- Activación de la llave magnética durante el check-in y bitácora de accesos.
- Gráfico de ocupación horaria expresado como porcentaje de plazas ocupadas sobre la capacidad total. Los valores son datos de demostración, no datos en tiempo real.
- Historial de accesos disponible tanto en el panel principal como en Ocupación horaria, con búsqueda y filtros por resultado.

Las detecciones de cámara se envían mediante `reportParkingSecurityEvent` desde `src/Services/ParkingSecurityEvents.js`; ya no hay botones manuales para generarlas. La detección requiere integración con el modelo ML o el controlador de cámara; esta demo no incluye esa conexión de hardware.

El inicio de sesión de demostración solo valida que los campos tengan contenido y mantiene el estado en memoria; cualquier valor permite entrar. La recuperación muestra el flujo previsto, pero no envía enlaces ni cambia claves. Para producción, integra un backend/proveedor de identidad con contraseñas almacenadas mediante hash resistente (Argon2id o bcrypt), verificación de correo, restablecimiento con tokens aleatorios de un solo uso y expiración, respuestas que no revelen si una cuenta existe, limitación de intentos, cookies `HttpOnly`/`Secure`/`SameSite`, protección CSRF, MFA para roles sensibles y registro de eventos. Nunca guardes contraseñas o tokens de sesión en `localStorage`.

## Estructura

- `src/App.jsx`: composición de navegación y vistas.
- `src/Hooks/useParkingManager.js`: estado, cálculos y acciones del estacionamiento.
- `src/Services/MockParkingService.js`: datos iniciales y serie de ocupación horaria de demostración.
- `src/Components/`: encabezado, dashboard, grilla, historial de accesos y alertas, formularios, gráfico de ocupación y elementos comunes de interfaz.

## Desarrollo

```sh
npm install
npm run dev
```

Validaciones disponibles:

```sh
npm run lint
npm run build
npm test
npm run test:integration
```

Las pruebas unitarias de la regla de registro usan el test runner nativo de Node. Las pruebas de integración usan Vitest y React Testing Library para recorrer el formulario real de huéspedes, el hook de estacionamiento, la ocupación y la bitácora.
