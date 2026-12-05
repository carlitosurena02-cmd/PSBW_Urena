# Practicando Node, Express y SQLite3

Actividad 004 de Programacion de Sistemas Basados en Web, son diez ejercicios independientes con Node.js, Express 5 y sqlite3, cada uno esta en su carpeta y se puede ejecutar por separado

Tecnologias: Node.js, Express 5, sqlite3 5 y Postman para probar las API, todo el codigo usa CommonJS

Estructura

| Carpeta o archivo | Contenido |
|---|---|
| ejercicio01 a ejercicio10 | El codigo de cada ejercicio |
| material_apoyo | Los archivos de apoyo de la actividad para preparar las bases |
| evidencias | Las capturas de cada ejercicio y el archivo peticiones.http con todas las peticiones de prueba |
| package.json y package-lock.json | Las dependencias del proyecto |

Instalacion

Se necesita tener Node.js instalado, despues desde la carpeta PracticandoNodeExpress se instalan las dependencias con "npm install"

Preparacion de las bases

Las bases .sqlite no se suben al repositorio porque se pueden volver a crear, para eso se ejecutan estos comandos desde la carpeta PracticandoNodeExpress

"node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite"

"node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite"

"node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite"

"node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite"

"node ejercicio10/init.cjs"

La base del ejercicio 8 no se prepara aparte, la crea el mismo script al ejecutarlo

Ejecucion de cada ejercicio

Todos los comandos se ejecutan desde la carpeta PracticandoNodeExpress

| Ejercicio | Tipo | Comando | Puerto | Base SQLite3 |
|---|---|---|---|---|
| 1 | Express | "node ejercicio01/server.js" | 3001 | No usa |
| 2 | Express | "node ejercicio02/server.js" | 3002 | No usa |
| 3 | Express | "node ejercicio03/server.js" | 3003 | No usa |
| 4 | Express | "node ejercicio04/server.js" | 3004 | No usa |
| 5 | SQLite3 | "node ejercicio05/demo.js" | No usa | ejercicio05/muestras.sqlite |
| 6 | SQLite3 | "node ejercicio06/demo.js" | No usa | ejercicio06/observaciones.sqlite |
| 7 | SQLite3 | "node ejercicio07/demo.js" | No usa | ejercicio07/paquetes.sqlite |
| 8 | SQLite3 | "node ejercicio08/demo.js" | No usa | ejercicio08/estrellas.sqlite |
| 9 | Express y SQLite3 | "node ejercicio09/server.js" | 3009 | ejercicio09/registros.sqlite |
| 10 | Express y SQLite3 | "node ejercicio10/app.cjs" | 3010 | ejercicio10/etiquetas.sqlite |

Como repetir las pruebas

Los ejercicios 1, 2, 3, 4, 9 y 10 se prueban con Postman o con el archivo "evidencias/peticiones.http", que tiene todas las peticiones de cada ejercicio con su resultado esperado, se enciende el servidor del ejercicio y se mandan sus peticiones, el archivo se puede usar con la extension REST Client de VS Code o copiando cada peticion en Postman

Los ejercicios 5, 6, 7 y 8 no usan Postman, se prueban ejecutando su demo.js y revisando lo que sale en la terminal, los ejercicios 5 y 7 modifican la base, asi que para repetirlos desde el inicio hay que preparar una base nueva como se explica en su seccion

__________________________________________________________________________________________________________________________________

# Ejercicio 1 - Conversion de duraciones por lote

Archivo: "ejercicio01/server.js"

Comando (desde la raiz): "node ejercicio01/server.js"

Puerto: 3001

Endpoint: "POST /api/duraciones"

Recibe: un objeto con la propiedad "segundos", un arreglo no vacio de enteros seguros mayores o iguales a 0

Devuelve: 200 con "resultados" (segundosOriginales, horas, minutos, segundos) en el mismo orden; 400 con "errores" (indice, valor, motivo) o con un "error" general

Validaciones: cada elemento debe ser de tipo number, entero, dentro del rango de enteros seguros y no negativo. Se validan todos los elementos antes de convertir y, si alguno es invalido, se rechaza el lote completo

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Lote valido | {"segundos":[0,65,3661]} | 200, tres conversiones | 200, 0h 0m 0s / 0h 1m 5s / 1h 1m 1s |
| 2 | Arreglo vacio | {"segundos":[]} | 400, error general | 400, error general |
| 3 | Lote con invalidos | {"segundos":[60,-1,"90",2.5]} | 400, errores en indices 1, 2 y 3 sin conversiones | 400, errores en indices 1, 2 y 3 |
| 4 | Sin nada | {} | 400, error general | 400, error general |
| 5 | Fuera de rango | {"segundos":[10,9007199254740992]} | 400, error en indice 1 | 400, error en indice 1 |
| 6 | JSON mal escrito | {"segundos":[1,2 | 400, JSON no valido | 400, JSON no valido |

### Capturas

[Lote valido](evidencias/ejercicio01/01LoteVacio.png)
[Arreglo vacio](evidencias/ejercicio01/02_ArregloVacio.png)
[Lote con invalidos](evidencias/ejercicio01/03_LoteConInvalidos.png)
[Sin nada](evidencias/ejercicio01/04_SinNada.png)
[Fuera de rango](evidencias/ejercicio01/05_FueraDeRango.png)
[JSON mal escrito](evidencias/ejercicio01/06_JSONMalEscrito.png)

#### Dificultad encontrada

Evitar devolver conversiones parciales cuando el lote tenia elementos invalidos. Lo resolvi validando primero todo el arreglo con "forEach" y luego convirtiendolo con "map" solo si no habia errores

##### Uso de IA

Si utilice IA, le pregunte como validar los tipos que fueran enteros pero no demasiado grandes, lo que hace es primero revisar el valor que sea de tipo number y despues usa issafeinteger para descartar decimales y numeros fuera del rango

__________________________________________________________________________________________________________________________________

# Ejercicio 2 - Estadisticas con filtros

Archivo: "ejercicio02/server.js"

Comando (desde la raiz): "node ejercicio02/server.js"

Puerto: 3002

Endpoint: "POST /api/estadisticas"

Recibe: un objeto con "mediciones" (arreglo no vacio de numeros finitos) y, de forma opcional, "minimo" y "maximo" (numeros finitos e inclusivos)

Devuelve: 200 con "cantidad", "promedio" (redondeado a dos decimales), "minimo" y "maximo" de las mediciones seleccionadas; si ninguna coincide, "cantidad" es 0 y los demas valores son null. 400 con "errores" (indice, valor, motivo) o con un "error" general

Validaciones: el arreglo completo se valida antes de calcular; no se aceptan textos, null ni otros tipos; los limites, si vienen, deben ser numeros finitos y "minimo" no puede ser mayor que "maximo". Un limite ausente no restringe ese extremo y el arreglo recibido no se modifica

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Ejemplo del PDF | {"mediciones":[12,18,23,30],"minimo":15,"maximo":25} | 200, cantidad 2, promedio 20.5, minimo 18, maximo 23 | 200, cantidad 2, promedio 20.5, minimo 18, maximo 23 |
| 2 | Sin coincidencias | {"mediciones":[12,18,23,30],"minimo":100,"maximo":200} | 200, cantidad 0 y valores null | 200, cantidad 0 y valores null |
| 3 | Limites invertidos | {"mediciones":[12,18,23,30],"minimo":30,"maximo":10} | 400, limites invertidos | 400, limites invertidos |
| 4 | Dato de tipo incorrecto | {"mediciones":[12,"18",23]} | 400, error en indice 1 | 400, error en indice 1 |

### Capturas

[Ejemplo del PDF](evidencias/ejercicio02/01_EjemploPDF.png)
[Sin coincidencias](evidencias/ejercicio02/02_SinCoincidencias.png)
[Limites invertidos](evidencias/ejercicio02/03_LimitesInvertidos.png)
[Dato de tipo incorrecto](evidencias/ejercicio02/04_DatoTipoIncorrecto.png)
[Limite como texto](evidencias/ejercicio02/05_LimiteString.png)

#### Dificultad encontrada

Hacer que un limite ausente no restringiera las mediciones, lo resolvi comprobando si el limite era undefined dentro del "filter": si no venia, esa condicion se daba por cumplida

##### Uso de IA

Si utilice IA, le pregunte como redondear el promedio a dos decimales sin que se volviera texto, porque "toFixed(2)" devolvia "20.50" como cadena, lo que me dio la IA fue una solucion que usa "Math.round(valor * 100) / 100", que devuelve 20.5 como number, y la puse en la funcion "redondear2" para aplicarla al promedio

__________________________________________________________________________________________________________________________________

# Ejercicio 3 - Validaciones mediante middleware

Archivo: "ejercicio03/server.js"

Comando (desde la raiz): "node ejercicio03/server.js"

Puerto: 3003

Endpoint: "POST /api/coordenadas"

Recibe: un objeto con "latitud" y "longitud", ambos obligatorios y de tipo number

Devuelve: 200 con {"valida":true,"coordenadas":{"latitud":...,"longitud":...}} cuando los datos son correctos; 400 con un arreglo "errores" donde cada elemento indica "campo" y "motivo"

Validaciones: un middleware propio ("validarCoordenadas") revisa el cuerpo antes de llegar a la ruta. Comprueba presencia, tipo (numero finito, sin convertir cadenas) y rango: latitud de -90 a 90 y longitud de -180 a 180, incluidos los extremos. Los errores de ambos campos se acumulan y, si existen, el middleware responde 400 sin llamar a next(), por lo que la ruta de exito no se ejecuta

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Valido | {"latitud":19.18,"longitud":-96.14} | 200, valida true con las coordenadas | 200, valida true con las coordenadas |
| 2 | Extremos permitidos | {"latitud":90,"longitud":-180} | 200, valida true | 200, valida true |
| 3 | Errores en ambos campos | {"latitud":"45","longitud":200} | 400, errores en latitud y longitud | 400, errores en latitud y longitud |
| 4 | Falta un campo | {"latitud":10} | 400, longitud es obligatoria | 400, longitud es obligatoria |

### Capturas

[Valido](evidencias/ejercicio03/01_Correcto.png)
[Extremos permitidos](evidencias/ejercicio03/02_ExtremosPermitidos.png)
[Errores en ambos campos](evidencias/ejercicio03/03_ErroresAmbosCampos.png)
[Falta un campo](evidencias/ejercicio03/04_CampoFaltante.png)

#### Dificultad encontrada

Al principio la validacion se detenia en el primer error y no mostraba los dos campos juntos, lo resolvi haciendo una funcion validarcampo que va guardando cada error en un mismo arreglo y la llame para latitud y para longitud antes de revisar si tenia que responder 400

##### Uso de IA

Si utilice IA, le pregunte como hacer que el middleware detuviera la peticion cuando los datos estan mal, lo que hace es responder con status 400 y no llamar a next, asi la ruta de exito no se ejecuta y cuando todo esta bien si llama a next para que siga a la ruta

__________________________________________________________________________________________________________________________________

# Ejercicio 4 - Router y manejo centralizado de errores

Archivos: "ejercicio04/server.js" (arranque del servidor) y "ejercicio04/operacionesRouter.js" (rutas)

Comando (desde la raiz): "node ejercicio04/server.js"

Puerto: 3004

Endpoints: "GET /api/operaciones/division?a=...&b=..." y "GET /api/operaciones/raiz?valor=..."

Recibe: parametros de consulta numericos; "a" y "b" en la division y "valor" en la raiz.

Devuelve: 200 con {"resultado":...}; 400 si un parametro falta, esta vacio, esta repetido, no es numerico o no es finito; 422 si "b" es cero o "valor" es negativo; 404 en JSON para rutas inexistentes; 500 con un mensaje generico ante errores inesperados. Todos los errores tienen la forma {"error":"mensaje"}

Validaciones: las rutas estan en un "express.Router" separado del arranque. Una funcion "leerNumero" convierte y valida cada parametro y, si algo falla, lanza un error con su codigo HTTP. Las rutas no responden los errores: los propagan a un middleware central de cuatro parametros que emite el codigo y el mensaje, y que responde 500 generico para cualquier error no previsto

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Division correcta | /api/operaciones/division?a=12&b=3 | 200, resultado 4 | 200, resultado 4 |
| 2 | Raiz correcta | /api/operaciones/raiz?valor=81 | 200, resultado 9 | 200, resultado 9 |
| 3 | Falta un parametro | /api/operaciones/division?a=12 | 400, falta el parametro b | 400, falta el parametro b |
| 4 | Division entre cero | /api/operaciones/division?a=12&b=0 | 422, operacion no permitida | 422, operacion no permitida |
| 5 | Raiz de negativo | /api/operaciones/raiz?valor=-4 | 422, operacion no permitida | 422, operacion no permitida |
| 6 | Ruta inexistente | /api/operaciones/potencia | 404, ruta no encontrada | 404, ruta no encontrada |
| 7 | Parametro repetido | /api/operaciones/division?a=12&a=4&b=3 | 400, parametro repetido | 400, parametro repetido |

### Capturas

[Division correcta](evidencias/ejercicio04/01_DivisionCorrecta.png)
[Raiz correcta](evidencias/ejercicio04/02_RaizCorrecta.png)
[Falta un parametro](evidencias/ejercicio04/03_FaltaUnParametro.png)
[Division entre cero](evidencias/ejercicio04/04_DivisionPorCero.png)
[Raiz de negativo](evidencias/ejercicio04/05_RaizEnNegativo.png)
[Ruta inexistente](evidencias/ejercicio04/06_RutaInexistente.png)
[Parametro repetido](evidencias/ejercicio04/07_ParametroRepetido.png)

#### Dificultad encontrada

Un parametro vacio como a= pasaba como si fuera cero porque Number de un texto vacio da 0, lo resolvi revisando primero con trim que el texto no estuviera vacio antes de convertirlo a numero

##### Uso de IA

Si utilice IA, le pregunte como mandar todos los errores a un solo lugar sin repetir el mismo bloque de respuesta en cada ruta, lo que hace es crear un error con su codigo y lanzarlo con throw dentro de la ruta, y express lo manda solo al middleware de cuatro parametros que es el que responde con el codigo y el mensaje

__________________________________________________________________________________________________________________________________

# Ejercicio 5 - Insercion multiple con transaccion

Archivos: "ejercicio05/db.js" (funciones auxiliares con promesas), "ejercicio05/muestras.js" (funcion insertarLote) y "ejercicio05/demo.js" (script de demostracion)

Preparacion de la base (desde la raiz): "node material_apoyo/preparar.cjs 05 ejercicio05/muestras.sqlite"

Comando (desde la raiz): "node ejercicio05/demo.js"

Base SQLite3: "ejercicio05/muestras.sqlite"

Repetir las pruebas desde el estado inicial: "node material_apoyo/preparar.cjs 05 ejercicio05/muestras_prueba2.sqlite" y despues "node ejercicio05/demo.js ejercicio05/muestras_prueba2.sqlite"

Recibe: insertarLote(muestras) recibe un arreglo de objetos con "codigo" y "masa_gramos" y devuelve una promesa

Devuelve: la cantidad de muestras insertadas cuando se confirma el lote, si el lote es invalido o falla un INSERT, la promesa se rechaza con el motivo

Validaciones: antes de tocar la base se revisa que el arreglo no este vacio, que "codigo" sea texto no vacio despues de trim y que "masa_gramos" sea un numero finito positivo. Despues se inicia una transaccion con BEGIN, se ejecutan los INSERT parametrizados uno por uno y solo al terminar todos se confirma con COMMIT; si cualquier INSERT falla se ejecuta ROLLBACK y no queda ningun registro del lote. La conexion se cierra cuando terminan todas las operaciones del script

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Lote correcto | [{"codigo":"M011","masa_gramos":1.1},{"codigo":"M012","masa_gramos":2.2}] | COMMIT, se agregan M011 y M012 | COMMIT, se agregan M011 y M012 |
| 2 | Codigo repetido | [{"codigo":"M010","masa_gramos":1.2},{"codigo":"M001","masa_gramos":5}] | Error UNIQUE, ROLLBACK y M010 no queda guardada | Error UNIQUE, ROLLBACK y M010 no queda guardada |
| 3 | Masa invalida | [{"codigo":"M020","masa_gramos":-3}] | Lote rechazado sin modificar la base | Lote rechazado sin modificar la base |

### Capturas

[Lote correcto](evidencias/ejercicio05/01_LoteCorrecto.png)
[Codigo repetido](evidencias/ejercicio05/02_CodigoRepetidoRollback.png)
[Masa invalida](evidencias/ejercicio05/03_MasaInvalida.png)

#### Dificultad encontrada

Al principio los insert se mandaban todos al mismo tiempo y el mensaje de exito salia antes de que terminaran, lo resolvi pasando sqlite3 a promesas y usando await dentro de un for para que cada insert espere al anterior y el commit solo se haga al final

##### Uso de IA

Si utilice IA, le pregunte como hacer que si falla un insert no se quede guardado nada del lote, lo que hace es empezar con begin, hacer los insert dentro de un try y si todos salen bien hace commit, y si alguno falla entra al catch y hace rollback para deshacer lo que ya se habia insertado

__________________________________________________________________________________________________________________________________

# Ejercicio 6 - Consultas con filtros y paginacion

Archivos: "ejercicio06/db.js" son las funciones para usar sqlite3 con promesas, "ejercicio06/observaciones.js" tiene la funcion buscarObservaciones y "ejercicio06/demo.js" es el script que hace las pruebas

Preparacion de la base (desde la raiz): "node material_apoyo/preparar.cjs 06 ejercicio06/observaciones.sqlite"

Comando (desde la raiz): "node ejercicio06/demo.js"

Base SQLite3: "ejercicio06/observaciones.sqlite"

Recibe: un objeto con categoria y texto que son opcionales, y pagina y limite que si no se mandan valen 1 y 5

Devuelve: un objeto con total, pagina, limite y datos, donde total son todas las coincidencias y datos solo las filas de la pagina, si no hay coincidencias o la pagina no existe datos queda vacio pero el total se queda con el numero real

Validaciones: categoria y texto si vienen tienen que ser texto no vacio, pagina tiene que ser entero desde 1 y limite entero de 1 a 20, si algo esta mal se avisa con un error y no se hace ninguna consulta, la categoria se compara completa y el texto se busca con like dentro de la descripcion, los dos filtros se juntan con and y todos los valores van como parametros, siempre se ordena por id y se usa limit y offset para la pagina

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Ejemplo del PDF | {"categoria":"flora","texto":"hojas","pagina":2,"limite":2} | total 5, ids 6 y 10 | total 5, ids 6 y 10 |
| 2 | Pagina sin filas | {"categoria":"flora","texto":"hojas","pagina":10,"limite":2} | total 5, datos vacio | total 5, datos vacio |
| 3 | Paginacion invalida | {"categoria":"flora","pagina":1,"limite":0} | error de limite sin consultar | error de limite sin consultar |
| 4 | Sin coincidencias | {"categoria":"flora","texto":"cuarzo"} | total 0, datos vacio | total 0, datos vacio |

### Capturas

[Ejemplo del PDF](evidencias/ejercicio06/01_EjemploPDF.png)
[Pagina sin filas](evidencias/ejercicio06/02_PaginaSinFilas.png)
[Paginacion invalida](evidencias/ejercicio06/03_PaginacionInvalida.png)
[Sin coincidencias](evidencias/ejercicio06/04_SinCoincidencias.png)

#### Dificultad encontrada

Cuando la pagina no existia el total salia en 0 porque lo estaba contando con las mismas filas de la pagina, lo resolvi haciendo dos consultas, una con count sin limit para el total y otra con limit y offset solo para los datos de la pagina

##### Uso de IA

Si utilice IA, le pregunte como armar el where cuando los filtros pueden venir o no, lo que hace es ir guardando en un arreglo las condiciones que si vienen y en otro arreglo sus valores, luego junta las condiciones con and y manda los valores como parametros para no meter el texto directo en el sql

__________________________________________________________________________________________________________________________________

# Ejercicio 7 - Actualizaciones condicionadas

Archivos: "ejercicio07/db.js" son las funciones para usar sqlite3 con promesas, "ejercicio07/paquetes.js" tiene la funcion cambiarEstado y "ejercicio07/demo.js" es el script que hace las pruebas

Preparacion de la base (desde la raiz): "node material_apoyo/preparar.cjs 07 ejercicio07/paquetes.sqlite"

Comando (desde la raiz): "node ejercicio07/demo.js"

Base SQLite3: "ejercicio07/paquetes.sqlite"

Repetir las pruebas desde el estado inicial: "node material_apoyo/preparar.cjs 07 ejercicio07/paquetes_prueba2.sqlite" y despues "node ejercicio07/demo.js ejercicio07/paquetes_prueba2.sqlite"

Recibe: cambiarEstado recibe el id del paquete y el nuevo estado

Devuelve: un objeto con resultado que puede ser actualizado, no_encontrado o transicion_invalida, y si los argumentos estan mal lanza un error que lo avisa

Validaciones: el id tiene que ser entero positivo y el estado tiene que ser recibido, clasificado o despachado, solo se deja pasar de recibido a clasificado y de clasificado a despachado, el update lleva en el where el estado anterior que se espera y se revisan las filas afectadas, si no cambio ninguna se hace un select para saber si el paquete no existe o si la transicion no estaba permitida, y en ese caso el registro se queda igual

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Transicion permitida | cambiarEstado(1, "clasificado") | actualizado, id 1 queda en clasificado | actualizado, id 1 queda en clasificado |
| 2 | Transicion invalida | cambiarEstado(2, "recibido") | transicion_invalida, id 2 sigue en clasificado | transicion_invalida, id 2 sigue en clasificado |
| 3 | No encontrado | cambiarEstado(999, "clasificado") | no_encontrado, no existe la fila | no_encontrado, no existe la fila |
| 4 | Argumento invalido | cambiarEstado(1, "perdido") | error de argumento, id 1 sin cambios | error de argumento, id 1 sin cambios |

### Capturas

[Transicion permitida](evidencias/ejercicio07/01_TransaccionPermitida.png)
[Transicion invalida](evidencias/ejercicio07/02_TransaccionInvvalida.png)
[No encontrado](evidencias/ejercicio07/03_NoEncontrado.png)
[Argumento invalido](evidencias/ejercicio07/04_ArgumentoInvalido.png)

#### Dificultad encontrada

Cuando el update no cambiaba ninguna fila no sabia si era porque el paquete no existia o porque el estado no era el correcto, lo resolvi haciendo un select despues del update solo cuando changes da 0 para ver si la fila existe

##### Uso de IA

Si utilice IA, le pregunte como hacer que el update solo cambie el estado si el paquete esta en el estado anterior correcto, lo que hace es poner en el where el id y tambien el estado anterior esperado, y despues revisa this.changes para saber si de verdad se actualizo una fila

__________________________________________________________________________________________________________________________________

# Ejercicio 8 - Relaciones y consultas agregadas

Archivos: "ejercicio08/db.js" son las funciones para usar sqlite3 con promesas, "ejercicio08/estrellas.js" crea las tablas, inserta los datos y tiene la funcion resumenConstelaciones, y "ejercicio08/demo.js" es el script que hace las pruebas

Comando (desde la raiz): "node ejercicio08/demo.js"

Base SQLite3: "ejercicio08/estrellas.sqlite", la crea el propio script con los datos de "material_apoyo/ejercicio08/datos.json"

Recibe: no recibe nada, el script lee los datos del json

Devuelve: resumenConstelaciones regresa un arreglo ordenado por id de constelacion con id, nombre, cantidad_estrellas y promedio_brillo

Validaciones: se crean las tablas constelaciones y estrellas con nombre no vacio, nombre de constelacion unico, brillo numerico mayor o igual a cero y constelacion_id como clave foranea, antes de insertar se activa PRAGMA foreign_keys y se revisa que de 1, los datos se insertan con insert or ignore usando los ids del json para que no se dupliquen si se vuelve a correr, y el resumen se hace en una sola consulta con left join, count y avg para que salgan tambien las constelaciones sin estrellas

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Resumen completo | resumenConstelaciones() | Orion 2 y 5, Lira 1 y 8, Cisne 0 y null | Orion 2 y 5, Lira 1 y 8, Cisne 0 y null |
| 2 | Constelacion vacia | Cisne en el resumen | cantidad 0 y promedio null | cantidad 0 y promedio null |
| 3 | Referencia inexistente | estrella con constelacion_id 999 | error de clave foranea y 0 filas guardadas | error de clave foranea y 0 filas guardadas |
| 4 | Preparacion dos veces | ejecutar el script dos veces | 3 constelaciones y 3 estrellas las dos veces | 3 constelaciones y 3 estrellas las dos veces |

### Capturas

[Resumen y constelacion vacia](evidencias/ejercicio08/01_Resumen.png)
[Referencia inexistente](evidencias/ejercicio08/02_ReferenciaInexistente.png)
[Primera ejecucion](evidencias/ejercicio08/03_PrimeraEjecucion.png)
[Segunda ejecucion](evidencias/ejercicio08/04_SegundaEjecucion.png)

#### Dificultad encontrada

En el resumen Cisne no aparecia porque no tiene estrellas y luego aparecia con 1 estrella en vez de 0, lo resolvi usando left join para que no se pierdan las constelaciones sin estrellas y count de e.id en lugar de count de todo para que solo cuente estrellas reales

##### Uso de IA

Si utilice IA, le pregunte por que sqlite me dejaba guardar una estrella con una constelacion que no existe, lo que pasa es que en sqlite las claves foraneas vienen apagadas y hay que activarlas con PRAGMA foreign_keys = ON en cada conexion, y despues se revisa con PRAGMA foreign_keys que de 1 antes de insertar

__________________________________________________________________________________________________________________________________

# Ejercicio 9 - API con filtros combinados y SQLite3

Archivos: "ejercicio09/server.js" tiene la ruta y las validaciones, "ejercicio09/registrosRepo.js" tiene solo las consultas SQL y "ejercicio09/db.js" son las funciones para usar sqlite3 con promesas

Preparacion de la base (desde la raiz): "node material_apoyo/preparar.cjs 09 ejercicio09/registros.sqlite"

Comando (desde la raiz): "node ejercicio09/server.js"

Puerto: 3009

Base SQLite3: "ejercicio09/registros.sqlite", se puede cambiar con la variable de entorno DB_PATH solo para la prueba del error 500

Endpoint: "GET /api/registros?estacion=...&minimo=...&maximo=...&pagina=...&limite=..."

Recibe: filtros opcionales por query, estacion, minimo y maximo, y la paginacion con pagina y limite que si no se mandan valen 1 y 5

Devuelve: 200 con total, pagina, limite y datos, si no hay coincidencias datos sale vacio y total en 0, y si solo la pagina no existe datos sale vacio pero total se queda con las coincidencias reales, 400 si algun parametro esta mal y 500 con un mensaje generico si falla sqlite

Validaciones: los parametros llegan como texto y se revisan antes de consultar, si vienen vacios, repetidos, no son numero o no son finitos se responde 400, tambien si minimo es mayor que maximo, pagina tiene que ser entero desde 1 y limite entero de 1 a 20, la estacion se compara completa sin importar mayusculas con collate nocase y los limites de temperatura son inclusivos, todos los filtros se juntan con and, los valores van como parametros, se ordena por id y la respuesta solo se manda cuando termina la consulta

## Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Ejemplo del PDF | ?estacion=Norte&minimo=12&maximo=20&pagina=1&limite=2 | 200, total 3, ids 1 y 4 | 200, total 3, ids 1 y4 |
| 2 | Segunda pagina | ?estacion=Norte&minimo=12&maximo=20&pagina=2&limite=2 | 200, total 3, solo id 7 | 200, total 3, solo id 7 |
| 3 | Sin coincidencias | ?estacion=Norte&minimo=40&maximo=50 | 200, total 0, datos vacio | 200, total 0, datos vacio |
| 4 | Limites invertidos | ?minimo=20&maximo=10 | 400, limites invertidos | 400, limites invertidos |
| 5 | Paginacion invalida | ?limite=25 | 400, limite fuera de rango | 400, limite fuera de rango |
| 6 | Error 500 | copia con la tabla renombrada usando DB_PATH | 500, mensaje generico | 500, mensaje generico |
| 7 | Estacion en minusculas | ?estacion=norte&minimo=12&maximo=20&pagina=1&limite=2 | 200, igual que el caso 1 | 200, igual que el caso 1 |

### Capturas

[Ejemplo del PDF](evidencias/ejercicio09/01_EjemploDelPDF.png)
[Segunda pagina](evidencias/ejercicio09/02_SegundaPagina.png)
[Sin coincidencias](evidencias/ejercicio09/03_SinCoincidencias.png)
[Limites invertidos](evidencias/ejercicio09/04_LimitesInvertidos.png)
[Paginacion invalida](evidencias/ejercicio09/05_PaginacionInvalida.png)
[Error 500](evidencias/ejercicio09/06_Error500.png)
[Estacion en minusculas](evidencias/ejercicio09/07_EstacionMinusculas.png)

Prueba del error 500: se creo una copia con "node material_apoyo/preparar.cjs 09 ejercicio09/registros_error.sqlite", se le cambio el nombre a la tabla y se arranco el servidor con "$env:DB_PATH="ejercicio09/registros_error.sqlite"; node ejercicio09/server.js", despues se quito la variable con "Remove-Item Env:DB_PATH" para que el servidor vuelva a usar la base original

#### Dificultad encontrada

No sabia como provocar el error 500 sin borrar la base, lo resolvi haciendo que el servidor lea la ruta de la base desde la variable DB_PATH, asi pude arrancarlo con una copia que tiene la tabla renombrada y luego quitar la variable para regresar a la base normal, para esto me apoye en la IA porque no sabia que se podia cambiar la base con una variable de entorno

##### Uso de IA

Si utilice IA, le pregunte como comparar la estacion sin importar mayusculas, lo que hace es agregar collate nocase en la condicion del where, asi norte y Norte se toman igual y solo afecta a las letras de la A a la Z como pide la actividad, tambien me ayudo con el error 500, le pregunte como provocarlo sin borrar la base y me explico que hiciera una copia con el preparador, le cambiara el nombre a la tabla y arrancara el servidor con DB_PATH apuntando a esa copia, asi la consulta falla y responde 500 con un mensaje generico, y al final se quita la variable con Remove-Item Env:DB_PATH para regresar a la base normal
__________________________________________________________________________________________________________________________________

# Ejercicio 10 - Correccion de una API defectuosa

Archivos: "ejercicio10/app_defectuosa.cjs" es el original sin cambios, "ejercicio10/app.cjs" es la version corregida, y "ejercicio10/schema.sql" e "ejercicio10/init.cjs" crean la base, los cuatro se copiaron de "material_apoyo/ejercicio10"

Preparacion de la base (desde la raiz): "node ejercicio10/init.cjs"

Comando (desde la raiz): "node ejercicio10/app.cjs"

Puerto: 3010

Base SQLite3: "ejercicio10/etiquetas.sqlite"

Repetir las pruebas desde el estado inicial: "Remove-Item ejercicio10/etiquetas.sqlite" y despues "node ejercicio10/init.cjs"

Endpoints: "GET /api/etiquetas?buscar=...", "POST /api/etiquetas", "PATCH /api/etiquetas/:id" y "DELETE /api/etiquetas/:id"

Recibe: en POST y PATCH un objeto con nombre, en PATCH y DELETE el id en la ruta, y en GET el texto a buscar por query

Devuelve: GET 200 con las etiquetas que coinciden, POST 201 con id y nombre, PATCH 200 con id y nombre, DELETE 204 sin cuerpo, 400 si los datos estan mal, 404 si el id no existe o la ruta no existe, 409 si el nombre ya esta registrado y 500 con un mensaje generico si pasa algo inesperado

Validaciones: nombre tiene que ser texto no vacio despues de trim y los ids enteros positivos, si no se responde 400, el nombre sigue siendo unico en la base y si se repite se responde 409 sin detener el servidor

## Correcciones

| # | Falla en app_defectuosa.cjs | Correccion en app.cjs | Prueba que lo demuestra |
|---|---|---|---|
| 1 | La busqueda pegaba el texto directo en el SQL y una comilla rompia la consulta | Se cambio a una consulta parametrizada con LIKE ? | Prueba 2, buscar D'Angelo responde 200 |
| 2 | El registro respondia 201 antes de terminar el INSERT, aunque fallara | La respuesta se manda una sola vez dentro del callback, 201 con id y nombre si funciona y 409 si el nombre se repite | Pruebas 1 y 3 |
| 3 | PATCH y DELETE decian exito aunque el id no existiera | Se revisa this.changes, si es 0 se responde 404, si no PATCH da 200 y DELETE 204 sin cuerpo | Pruebas 5 y 6 |
| 4 | Los errores de los callbacks hacian throw y tumbaban el servidor o se quedaban sin respuesta | Cada error responde JSON con 409 o 500 y el servidor sigue atendiendo | Pruebas 3 y 4, despues del 409 el GET sigue respondiendo 200 |

### Pruebas

| # | Caso | Entrada | Esperado | Obtenido |
|---|---|---|---|---|
| 1 | Registro de D'Angelo | POST /api/etiquetas {"nombre":"D'Angelo"} | 201, id 3 y nombre D'Angelo | 201, id 3 y nombre D'Angelo |
| 2 | Busqueda de D'Angelo | GET /api/etiquetas?buscar=D'Angelo | 200, lista con D'Angelo | 200, lista con D'Angelo |
| 3 | Nombre repetido | POST /api/etiquetas {"nombre":"D'Angelo"} | 409, nombre repetido | 409, nombre repetido |
| 4 | Peticion correcta despues de un error | GET /api/etiquetas | 200, Azul, Naranja y D'Angelo | 200, Azul, Naranja y D'Angelo |
| 5 | PATCH con id 999 | PATCH /api/etiquetas/999 {"nombre":"Verde"} | 404, no encontrada | 404, no encontrada |
| 6 | DELETE con id 999 | DELETE /api/etiquetas/999 | 404, no encontrada | 404, no encontrada |
| 7 | Entrada invalida | POST /api/etiquetas {"nombre":"   "} | 400, nombre invalido | 400, nombre invalido |


#### Capturas

[Registro de D'Angelo](evidencias/ejercicio10/01_RegistroDeDAngelo.png)
[Busqueda de D'Angelo](evidencias/ejercicio10/02_BusquedaDAngelo.png)
[Nombre repetido](evidencias/ejercicio10/03_NombreRepetido.png)
[Peticion correcta despues de un error](evidencias/ejercicio10/04_PeticionCorrectaDespuesDeUnError.png)
[PATCH con id 999](evidencias/ejercicio10/05_PATCHConID999.png)
[DELETE con id 999](evidencias/ejercicio10/06_DELETEConID999.png)
[Entrada invalida](evidencias/ejercicio10/07_EntradaInvalida.png)

##### Dificultad encontrada

Me costo ver por que el servidor se caia con algunos errores, era porque el throw dentro del callback de sqlite no lo atrapa express y termina todo el proceso, lo resolvi quitando los throw y respondiendo en cada callback con return y un json con el codigo que tocaba, 409 para el nombre repetido y 500 para lo demas. Tambien tuve problema con la busqueda de D'Angelo, en el codigo original la comilla del nombre cerraba el texto dentro del sql y la consulta tronaba, lo resolvi cambiando la concatenacion por un LIKE ? y mandando el texto con los % como parametro, asi la comilla ya no afecta. Otra cosa que no habia notado es que el post respondia 201 aunque el insert fallara porque la respuesta estaba afuera del callback, lo resolvi moviendo la respuesta adentro del callback para que solo se mande cuando el insert ya termino y se sepa si funciono o no

###### Uso de IA

Si utilice IA, le pregunte como saber si el patch o el delete de verdad cambiaron algo, lo que hace es usar function en lugar de flecha en el callback de db.run para poder leer this.changes, si da 0 es que el id no existe y se responde 404, y con this.lastID se saca el id de la etiqueta nueva en el post. Tambien le pregunte como distinguir el error del nombre repetido de los demas errores de sqlite, lo que hace es revisar que err.code sea SQLITE_CONSTRAINT y que el mensaje tenga la palabra UNIQUE, si es asi se responde 409 y si no se responde 500 con un mensaje generico sin mostrar el sql. Y por ultimo le pregunte como validar el id que llega en la ruta, me explico que llega como texto y que se puede revisar con una expresion regular que solo acepte numeros enteros desde 1, si no cumple se responde 400 antes de tocar la base
__________________________________________________________________________________________________________________________________