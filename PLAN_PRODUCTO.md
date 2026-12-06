# LIANT

LIANT es una aplicacion Android de entrenamiento en casa con un bucle diario inspirado en los videojuegos: una mision principal mantiene la constancia, las sidequests desarrollan habilidades concretas y el perfil muestra una progresion que no desaparece aunque se pierda la racha.

## Prototipo actual

La aplicacion movil Expo/React Native está en `forja-mobile`. Para iniciarla desde VS Code:

```powershell
cd forja-mobile
npx expo start
```

Escanea el QR con Expo Go en un dispositivo Android conectado a la misma red. La primera iteracion movil incluye:

- Navegacion Expo Router entre Inicio, Actividad, Equipo y Perfil.
- Mision diaria, racha, hidratacion, stats ilustrativas y sidequest.
- Registro de esfuerzo y dolor al terminar una sesion.
- Inventario de equipo y seleccion de nivel inicial.
- Estado compartido durante la sesion, aun sin persistencia local.

Los datos y las rutinas son demostrativos: aun no existe onboarding, persistencia, personalizacion validada, notificaciones, sincronizacion ni recomendaciones clinicas. El prototipo web de referencia sigue disponible en `index.html`.

## Alcance recomendado del MVP

1. Onboarding de 5-7 minutos
   - Objetivo principal, edad, altura, peso, sexo opcional, experiencia y lesiones.
   - Disponibilidad semanal y franjas ocupadas.
   - Equipamiento real disponible en casa.
   - Pruebas iniciales seguras: sentarse y levantarse, flexiones adaptadas, plancha, caminata y movilidad. Las dominadas y cargas solo si la persona ya tiene experiencia.
   - Consentimiento, privacidad y aviso de que la app no diagnostica ni sustituye a un profesional.

2. Motor de plan
   - Genera una semana de sesiones por patrones: empuje, tiron, sentadilla, bisagra, core, locomocion y movilidad.
   - Alterna carga, tecnica, recuperacion y caminata. No exige entrenamiento duro todos los dias.
   - Una actividad minima valida la racha solo cuando sea apropiado; los dias de descanso planificados cuentan como descanso, no como trampa.
   - La racha se reinicia a cero despues de un dia no completado, pero XP, niveles, marcas y desbloqueos permanecen.

3. Progreso
   - Stats separadas: fuerza, resistencia, movilidad, energia, consistencia y recuperacion.
   - La puntuacion inicial debe ser una linea base personal, no una comparacion humillante con una media humana.
   - Actualizar con tendencia y calidad de ejecucion, no con un unico entrenamiento.
   - Cada 25 dias: check-in breve sobre dolor, esfuerzo percibido, sueño, energia, adherencia, cargas y barreras.

4. Notificaciones
   - Ventanas configurables para entrenamiento, agua, postura y cierre del dia.
   - Limite de notificaciones y modo silencio por trabajo/estudio.
   - Acciones directas: completar, posponer, cambiar horario y marcar que no es posible.
   - No enviar recordatorios durante sueno, reuniones o horas bloqueadas.

5. Alimentacion e inventario
   - Recomendador de ingredientes y alternativas, no prescriptor de recetas ni dietas medicas.
   - Filtros de alergias, preferencias, presupuesto y disponibilidad.
   - Los suplementos se registran como inventario, pero la app nunca debe calcular automaticamente dosis personalizadas sin revisar etiqueta, medicacion, condiciones medicas y limites de seguridad.

## Agente: diseño seguro

Separar el agente en funciones pequenas y auditables:

- **Perfilador:** resume tendencias y detecta cambios, sin diagnosticar.
- **Planificador:** selecciona ejercicios de un catalogo validado con reglas de nivel, equipo, tiempo y restricciones.
- **Entrenador diario:** explica la sesion, ofrece regresiones y pregunta por dolor o fatiga.
- **Recordador:** respeta horarios, limites y preferencias.
- **Revisor de ciclo:** procesa el check-in de 25 dias y propone cambios explicables.

El modelo no debe inventar ejercicios, modificar medicacion, dar dosis de suplementos, prometer resultados ni ignorar dolor. Ante dolor agudo, mareo, dolor toracico, falta de aire anormal o una posible lesion, debe detener la sesion y recomendar ayuda profesional.

## Arquitectura Android de bajo coste

- **Cliente:** Kotlin + Jetpack Compose para una app Android nativa; alternativa rapida: React Native + Expo.
- **Persistencia local:** Room o SQLite para que el diario funcione sin conexion.
- **Sincronizacion opcional:** Supabase cuando se necesiten cuenta, backup y funciones remotas.
- **Notificaciones:** WorkManager para tareas locales y Firebase Cloud Messaging solo para mensajes remotos necesarios.
- **IA:** reglas deterministas primero; un modelo pequeno o API con presupuesto limitado solo para redactar explicaciones y resumir datos ya filtrados.
- **Contenido:** catalogo versionado de ejercicios con video, musculos, nivel, regresiones, progresiones, contraindicaciones y equipo.
- **Coste:** MVP sin backend obligatorio; cuentas y sincronizacion como segundo hito. Evitar llamadas al modelo en cada pantalla.

## Modelo minimo de datos

- `UserProfile`: medidas, objetivos, restricciones, preferencias y consentimiento.
- `Availability`: franjas ocupadas, sueno, silencio y zona horaria.
- `Equipment`: tipo, carga, disponibilidad y requisitos.
- `Exercise`: patron, nivel, instrucciones, regresiones, progresiones y riesgos.
- `WorkoutPlan`: fecha, ejercicios, volumen, intensidad, motivo y estado.
- `SessionLog`: tiempo, esfuerzo, dolor, repeticiones, carga y notas.
- `Streak`: racha actual, mejor racha, ultima fecha valida y politica de reinicio.
- `StatSnapshot`: stats, fuente, confianza y fecha.
- `Quest` y `Achievement`: sidequest, progreso, recompensa y evidencia.
- `NotificationPreference`: categoria, ventana, limite y opt-out.

## Reglas de producto que conviene cerrar

- Definir que significa exactamente “dia completado”: sesion principal, caminata minima o actividad de movilidad.
- Definir si un dia de descanso planificado mantiene la racha o si la racha representa solo dias activos.
- No usar el sexo para limitar capacidad maxima; usarlo solo cuando exista una razon medica o de personalizacion respaldada.
- No premiar volumen excesivo. El XP debe valorar tecnica, regularidad, recuperacion y completar una carga razonable.
- Permitir editar datos historicos sin borrar progresion y registrar cambios para auditoria.
- Mostrar por que se recomienda cada ejercicio y como bajarlo de dificultad.
- Incluir exportacion y borrado de datos desde el perfil.

## Roadmap de iteraciones

### Iteracion 1: bucle diario

- Onboarding simulado.
- Calendario semanal.
- Completar una sesion y registrar esfuerzo/dolor.
- Reinicio de racha y conservacion del progreso.
- Tests de reglas de racha.

### Iteracion 2: plan personalizado

- Catalogo de ejercicios.
- Generador determinista por equipo, nivel, tiempo y disponibilidad.
- Regresiones y progresiones.
- Check-in de 25 dias.

### Iteracion 3: Android real

- Migrar la interfaz a Compose o React Native.
- Persistencia local, permisos de notificacion y background tasks.
- Onboarding accesible y estados offline.

### Iteracion 4: agente y comida

- Resumen semanal explicable.
- Recomendaciones de ingredientes con filtros.
- Notificaciones adaptativas con limite y silencio.
- Evaluacion de calidad y seguridad antes de lanzar a usuarios.

### Iteracion 5: beta cerrada

- 10-20 usuarios, con consentimiento.
- Medir activacion, sesiones completadas, abandono, notificaciones desactivadas, dolor reportado y retencion de 7/30 dias.
- No optimizar solo por racha: medir adherencia sostenible y bienestar reportado.

## Recomendaciones prioritarias

1. Empieza por el bucle “abrir, entender, hacer, registrar, cerrar”; es el nucleo que debe ser divertido y claro.
2. Trata la racha como motivacion, no como castigo. El reinicio que propones puede mantenerse, pero nunca borres estadisticas, logros ni aprendizaje.
3. Usa intensidad adaptable: RPE, tecnica, dolor y sueno deben poder reducir la sesion automaticamente.
4. Haz que el agente explique cada decision en una frase y permita corregirla.
5. Implementa primero recordatorios locales y configurables; los mensajes push y la IA remota pueden esperar.
6. Separa salud, entrenamiento y nutricion en modulos con limites claros.
7. Prueba accesibilidad desde el principio: tamano de texto, contraste, lector de pantalla, vibracion opcional y controles con una mano.
8. Instrumenta eventos anonimizados y con consentimiento para saber que pantallas ayudan realmente.
9. Revisa RGPD, politica de privacidad, tratamiento de datos de salud y requisitos de Google Play antes de recoger datos sensibles.
10. Para mantener el coste bajo, crea un catalogo de calidad y usa automatizacion solo donde aporte valor medible.
