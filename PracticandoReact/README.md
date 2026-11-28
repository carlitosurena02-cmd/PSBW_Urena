Incluye instrucciones para instalar las dependencias y ejecutar el proyecto. 

Etsplicacion

____________________________________________________________________________________________

Ejercicio 1: 

1. ¿Qué hace esta funcionalidad y en qué archivos está?
Este primer ejercicio me pidio que creaara los arreglos de los materiales 
ademas de 3 tipos de funciones, la normal de toda la vida, la funcion arrow con un return implicito y un arrow con el return explicito

los arreglos se encuentran en data/Materiales y las funciones en utils/Materiales

2. ¿Qué conceptos utilizaste?
siguiendo la estructura que recomendo la maestra exporte las funciones que se me pidieron ya que las tengo que utilizar mas adelante en el proyecto funciones arrow y el trim()

3. ¿Qué datos recibe y qué resultado produce?
pues las que reciben son las funcinoes, una te regresa el nombre y donde esta, la otra te dice si esta disponible o no y la ultima normaliza el texto quitandole los espacios al inicio y al final y lo pone en minusculas

4. ¿Qué dificultad encontraste y cómo la resolviste?

mas que nada fue que no recordaba bien como se declaraban las funciones arrow y tuve que buscarlo

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

si, lo pongo aqui porque no tenia otro anterior a este, me apoye de la ia para la creacion del proyecto porque como cambie de lap no sabia la instalacion de algunas cosas, me dio la instalacion y como crear el proyecto inicial, en el ejercicio 1 la use para generar los productos

____________________________________________________________________________________________

Ejercicio 2: 

1. ¿Qué hace esta funcionalidad y en qué archivos está?

En el ejercicio se me pidio que se separaran la interfaz en componentes independientes

• Encabezado.
• Formulario de registro.
• Controles de búsqueda y filtro.
• Lista de materiales.
• Tarjeta de material.
• Sección de detalle.

se ubican en components y estos son llamados por app.jsx

2. ¿Qué conceptos utilizaste?

useState, props, la propiedad key

3. ¿Qué datos recibe y qué resultado produce?

App guarda el arreglo de materiales con useState y se lo envía a ListaMateriales por props, ListaMateriales recorre el arreglo, genera una TarjetaMaterial por cada material, con key={material.id} 

4. ¿Qué dificultad encontraste y cómo la resolviste?

La página aparecía en blanco. Con F12 vi en la consola el error “Cannot access ‘disponible’ before initialization” en TarjetaMaterial. Pues resulta que la variable y la función importada tenían el mismo nombre, disponible, por lo que JavaScript intentaba usar la variable antes de que estuviera totalmente creada. Usé la función estaDisponible para resolverlo y guardé el resultado en la variable disponible.

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

Si, le pedi ayuda porque no entendia la indicacion y me fue explicando que tenia que hacer para poder cumplirla, me iba diciendo " crea este archivo y el documento tal en el cual debe de pasar esto y esto y yo iba escribiendo codigo y le iba pidiendo retroalimentacion o correcciones" ademas de que le pedi el CSS para las vistas porque si no le se nadotas al CSS
____________________________________________________________________________________________

Ejercicio 3: 

1. ¿Qué hace esta funcionalidad y en qué archivos está?

    Agrega la opcion de registrar un nuevo material, deja registrar los campos nombre, descripcion, categoria y ubicacion, los campos de texto abierto los valida que no sean solo espacios y antes de guardar el nuevo material verifica que no se repita el nombre con la ubicacion con otro que ya exista. cree el archivo "FormularioMaterial" para poner los campos y luego la funcion "RegistrarMaterial" en App

2. ¿Qué conceptos utilizaste?

    useState, evento onSubmit, e.preventDefault() para evitar que regcargara la pagina, trim() para la validacion al eliminar espacios, el método find

3. ¿Qué datos recibe y qué resultado produce?

    recibe lo que el usuario escribio, si es valido (no son solo espacios, no esta repetido el nombre y la ubicacion) lo registra, si esta repetido salta el mensaje de que ya existe ese material y si tiene solo espacios salta el mensaje de que todos los campos deben ser llenados

4. ¿Qué dificultad encontraste y cómo la resolviste?

    No sabia lo de mensajes de error sin alert() asi que tuve que recurrir a la IA para que me diera respuestas y poder implementar la funcionalidad

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

    Si, le pedi que me ayudara con los mensajes de error sin usar alert(), lo que me dio hace que cuando hay u error app guarda el texto del error en el estado "mensaje" y se lo pasa al formulario por props, el formulario lo muestra solo si hay texto y luego con un operador ternario elige el color para el error o para la confirmacion

____________________________________________________________________________________________

Ejercicio 4:

1. ¿Qué hace esta funcionalidad y en qué archivos está?

    es un buscador, te deja que escribas el nombre del material y lo ba buscando en tiempo real con el fragmento que vas escribiendo, tambien te deja seleccionar la categoria que quieres buscar y si solo quieres ver los materiales disponibles y puedes combinarlos. los capos estan en un documento que cree en components filtros y el filtrado esta en app

2. ¿Qué conceptos utilizaste?

    useState, elevación del estado, el método filter, includes, normalizarTexto

3. ¿Qué datos recibe y qué resultado produce?

    Recibe la escritura del nombre en tiempo real y va verificando si esa cadena se encuentra en el nombre de los materiales, tambien recibe la categoria y por filter solo se queda con esas igual que cuando recibe si solo quieres los disponibles

4. ¿Qué dificultad encontraste y cómo la resolviste?

    Se me complico hacer que los 3 filtros funcionaran al mismo tiempo, lo resolvi revisando cada filtro por separado dentro del filter y luego los junte, asi solo paracen los materiales que cumplen los tres criterios

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

    Si, la use para los 3 filtros porque no sabia se me patino el coco y no estaba dando una jaja, me ayudo a resolvrlo asi, cada vez que la busqueda cambia por ejemplo la categoria, la app revisa todos los materiales y solo muestra los que cumplen todo, sin borrar los demas, si un filtro no se usa todo lo ve ok y no afecta como filtro

____________________________________________________________________________________________

Ejercicio 5: 

1. ¿Qué hace esta funcionalidad y en qué archivos está?

    Cuando le das "Ver detalle" a una tarjeta, se muestran todos los datos de ese material en la seccion de la derecha, y con "Cerrar detalle" se quita. Esta en DetalleMaterial, el boton esta en TarjetaMaterial y la busqueda App

2. ¿Qué conceptos utilizaste?

    useState, find, props, pasar funciones por props y mostrar cosas distintas segun una condicion

3. ¿Qué datos recibe y qué resultado produce?

    Recibe el id del material al que le diste "detalle" y luego con find busca ese material en la lista completa y muestra sus datos

4. ¿Qué dificultad encontraste y cómo la resolviste?

    Al hacer el detalle me salio un error porque en algunos archivos importaba "Materiales# con mayuscula y se me fue uno con minuscula 
    me puse a buscar el error hasta que lo encontre y cambie la letra 

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

    Sí, la use para armar los tres casos del detalle, lo que hace es que al darle clic se guarda solo el id del material, y la app busca con find el material completo para mostrarlo, asi siempre se ve la informacion mas actual
____________________________________________________________________________________________

Ejercicio 6: 

1. ¿Qué hace esta funcionalidad y en qué archivos está?

    Se le agrega el boton de reservar a cada tarjeta para reservarlo si esta disponible y pasa a liberar si ya esta reservado, el boton lo puse en "TarjetaMaterial" y la funcionalidad en app

2. ¿Qué conceptos utilizaste?

    map, spread (los tres puntos), useState, ternario y pasar funciones por props.

3. ¿Qué datos recibe y qué resultado produce?

    Recibe el id del material, luego con el map hace una lista nueva donde ese material se copia con spread y lo unico que cambia es si esta reservado o no

4. ¿Qué dificultad encontraste y cómo la resolviste?

    No entendia porque no se podia cambiar directo el material con material,reservado = true, le pregunte a la IA y me dijo que react no se da cuenta del cambio de esa manera y por eso la pantalla no se actualiza

5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

    Si, use la IA para apoyarme con saber como cambiar un solo material sin modificarlo directamente, lo que me dio funiona mas o menos asi, al darle al boton se arma una lista nueva igual a la anterior pero con ese material cambiado 
____________________________________________________________________________________________

Ejercicio 7:

1. ¿Qué hace esta funcionalidad y en qué archivos está?
2. ¿Qué conceptos utilizaste?
3. ¿Qué datos recibe y qué resultado produce?
4. ¿Qué dificultad encontraste y cómo la resolviste?
5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

____________________________________________________________________________________________

Ejercicio 8:

1. ¿Qué hace esta funcionalidad y en qué archivos está?
2. ¿Qué conceptos utilizaste?
3. ¿Qué datos recibe y qué resultado produce?
4. ¿Qué dificultad encontraste y cómo la resolviste?
5. ¿Utilizaste inteligencia artificial? Responde Sí o No.

____________________________________________________________________________________________

Explicacion de las preguntas

• Qué información llega mediante props y cuál se conserva en estado.
• Por qué filtrar no debe eliminar materiales del arreglo original.
• Por qué actualizar el estado requiere crear nuevos arreglos u objetos.
• Qué hace el useEffect de persistencia y de qué depende.
• Por qué esta aplicación puede cambiar su interfaz sin recargar y por qué eso no significa que tenga un
servidor propio.