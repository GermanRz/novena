/**
 * Novena de Aguinaldos — Datos completos, paginación para proyección 16:9 y mapa multimedia.
 * Textos tradicionales colombianos íntegros (Fray Fernando de Jesús Larrea / Madre María Ignacia).
 * Compatible 100 % offline (sin módulos ES ni fetch local).
 */
(function (global) {
  'use strict';

  const media = {
    portada: {
      video: 'assets/video/portada.mp4',
      image: 'assets/img/portada.jpg',
      label: 'Portada',
      theme: 'star'
    },
    'todos-los-dias': {
      video: ['assets/video/todos_dias.mp4', 'assets/video/todos-los-dias.mp4'],
      image: ['assets/img/todos_dias.jpg', 'assets/img/todos-los-dias.jpg'],
      fallbackKey: 'portada',
      label: 'Oración para todos los días',
      theme: 'dawn'
    },
    consideracion: {
      video: 'assets/video/consideracion.mp4',
      image: 'assets/img/consideracion.jpg',
      fallbackKey: 'portada',
      label: 'Consideración diaria',
      theme: 'journey'
    },
    'dia-1': {
      video: ['assets/video/dia_1.mp4', 'assets/video/dia-1.mp4'],
      image: ['assets/img/dia_1.jpg', 'assets/img/dia-1.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 1 · 16 de diciembre',
      theme: 'star'
    },
    'dia-2': {
      video: ['assets/video/dia_2.mp4', 'assets/video/dia-2.mp4'],
      image: ['assets/img/dia_2.jpg', 'assets/img/dia-2.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 2 · 17 de diciembre',
      theme: 'mary'
    },
    'dia-3': {
      video: ['assets/video/dia_3.mp4', 'assets/video/dia-3.mp4'],
      image: ['assets/img/dia_3.jpg', 'assets/img/dia-3.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 3 · 18 de diciembre',
      theme: 'dawn'
    },
    'dia-4': {
      video: ['assets/video/dia_4.mp4', 'assets/video/dia-4.mp4'],
      image: ['assets/img/dia_4.jpg', 'assets/img/dia-4.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 4 · 19 de diciembre',
      theme: 'dawn'
    },
    'dia-5': {
      video: ['assets/video/dia_5.mp4', 'assets/video/dia-5.mp4'],
      image: ['assets/img/dia_5.jpg', 'assets/img/dia-5.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 5 · 20 de diciembre',
      theme: 'mary'
    },
    'dia-6': {
      video: ['assets/video/dia_6.mp4', 'assets/video/dia-6.mp4'],
      image: ['assets/img/dia_6.jpg', 'assets/img/dia-6.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 6 · 21 de diciembre',
      theme: 'journey'
    },
    'dia-7': {
      video: ['assets/video/dia_7.mp4', 'assets/video/dia-7.mp4'],
      image: ['assets/img/dia_7.jpg', 'assets/img/dia-7.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 7 · 22 de diciembre',
      theme: 'journey'
    },
    'dia-8': {
      video: ['assets/video/dia_8.mp4', 'assets/video/dia-8.mp4'],
      image: ['assets/img/dia_8.jpg', 'assets/img/dia-8.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 8 · 23 de diciembre',
      theme: 'joseph'
    },
    'dia-9': {
      video: ['assets/video/dia_9.mp4', 'assets/video/dia-9.mp4'],
      image: ['assets/img/dia_9.jpg', 'assets/img/dia-9.jpg'],
      fallbackKey: 'consideracion',
      label: 'Día 9 · 24 de diciembre',
      theme: 'manger'
    },
    virgen: {
      video: ['assets/video/maria.mp4', 'assets/video/virgen.mp4'],
      image: ['assets/img/maria.jpg', 'assets/img/virgen.jpg'],
      fallbackKey: 'portada',
      label: 'Oración a la Santísima Virgen',
      theme: 'mary'
    },
    'san-jose': {
      video: ['assets/video/jose.mp4', 'assets/video/san-jose.mp4'],
      image: ['assets/img/jose.jpg', 'assets/img/san-jose.jpg'],
      fallbackKey: 'portada',
      label: 'Oración a San José',
      theme: 'joseph'
    },
    gozos: {
      video: 'assets/video/gozos.mp4',
      image: 'assets/img/gozos.jpg',
      fallbackKey: 'portada',
      label: 'Los Gozos',
      theme: 'joy'
    },
    'nino-jesus': {
      video: ['assets/video/nino_dios.mp4', 'assets/video/nino-jesus.mp4'],
      image: ['assets/img/nino_dios.jpg', 'assets/img/nino-jesus.jpg'],
      fallbackKey: 'portada',
      label: 'Oración al Niño Jesús',
      theme: 'manger'
    },
    cierre: {
      video: 'assets/video/cierre.mp4',
      image: 'assets/img/cierre.jpg',
      fallbackKey: 'nino-jesus',
      label: 'Cierre',
      theme: 'star'
    }
  };

  const oracionTodosLosDias = {
    id: 'todos-los-dias',
    title: 'Oración para todos los días',
    shortTitle: 'Todos los días',
    mediaKey: 'todos-los-dias',
    pages: [
      {
        paragraphs: [
          'Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les disteis en vuestro Hijo la mejor prenda de vuestro amor, para que hecho hombre en las entrañas de una Virgen, naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio.',
          'En retorno de él os ofrezco la pobreza, humildad y demás virtudes de vuestro Hijo humanado, suplicándoos por sus divinos méritos, por las incomodidades con que nació y por las tiernas lágrimas que derramó en el pesebre, dispongáis nuestros corazones con humildad profunda, con amor encendido, con tal desprecio de todo lo terreno, que Jesús recién nacido tenga en ellos su cuna y more eternamente. Amén.'
        ],
        note: 'Se reza tres veces el Gloria al Padre.'
      }
    ]
  };

  const dias = [
    {
      day: 1,
      dateLabel: '16 Dic',
      dateFull: '16 de diciembre',
      shortTitle: 'Día 1',
      title: 'Consideración del Día Primero',
      mediaKey: 'dia-1',
      pages: [
        {
          paragraphs: [
            'En el principio de los tiempos el Verbo reposaba en el seno de su Padre, en lo más alto de los cielos; allí era la causa, a la par que el modelo de toda la creación. En esas profundidades de una incalculable eternidad permanecía el Niño de Belén. Allí es donde debemos buscar sus principios que jamás han comenzado; de allí debemos datar la genealogía del Eterno, que no tiene antepasados, y contemplar la vida de complacencia infinita que allí llevaba.',
            'La vida del Verbo Eterno en el seno de su Padre era una vida maravillosa y sin embargo, misterio sublime, busca otra morada: una mansión creada. No era porque en su mansión eterna faltase algo a su infinita felicidad, sino porque su misericordia infinita anhelaba la redención y la salvación del género humano, que sin Él no podría verificarse.'
          ]
        },
        {
          paragraphs: [
            'El pecado de Adán había ofendido a un Dios y esa ofensa infinita no podría ser condonada sino por los méritos del mismo Dios. La raza de Adán había desobedecido y merecido un castigo eterno; era, pues, necesario para salvarla y satisfacer su culpa, que Dios, sin dejar el cielo, tomase la forma del hombre sobre la tierra y con la obediencia a los designios de su Padre, expiase aquella desobediencia, ingratitud y rebeldía.',
            'Era necesario en las miras de su amor, que tomase la forma, las debilidades e ignorancia inconscientes de la infancia, para expiar las debilidades e ignorancia sistemáticas del hombre; que creciese para darle crecimiento espiritual; que sufriese, para enseñarle a morir a sus pasiones y a su orgullo y por eso el Verbo Eterno ardiendo en deseos de salvar al hombre resolvió hacerse hombre también y así redimir al culpable.'
          ]
        }
      ]
    },
    {
      day: 2,
      dateLabel: '17 Dic',
      dateFull: '17 de diciembre',
      shortTitle: 'Día 2',
      title: 'Consideración del Día Segundo',
      mediaKey: 'dia-2',
      pages: [
        {
          paragraphs: [
            'El Verbo Eterno se halla a punto de tomar su naturaleza creada en la santa casa de Nazaret, en donde moraban María y José. Cuando la sombra del secreto divino vino a deslizarse sobre ella, María estaba sola y engolfada en la oración. Pasaba las silenciosas horas de la noche en la unión más estrecha con Dios y mientras oraba, el Verbo tomó posesión de su morada creada. Sin embargo, no llegó inopinadamente; antes de presentarse, envió un mensajero que fue el Arcángel San Gabriel, para pedir a María de parte de Dios su consentimiento para la Encarnación. El Creador no quiso efectuar este gran misterio sin la aquiescencia de su criatura.',
            'Aquel momento fue muy solemne: era potestativo en María el rehusar… ¡Con qué adorables delicias, con qué inefable complacencia aguardaría la Santísima Trinidad a que María abriese los labios y pronunciase el «fiat» que debió de ser suave melodía para sus oídos,'
          ]
        },
        {
          paragraphs: [
            'y con el cual se conformaba su profunda humildad a la omnipotente voluntad divina! La Virgen inmaculada ha dado su asentimiento. El Arcángel ha desaparecido. Dios se ha revestido de una naturaleza creada; la voluntad eterna está cumplida y la creación completa.',
            'En las regiones del mundo angélico estallaba un júbilo inmenso, pero la Virgen María ni lo oía, ni hubiera prestado atención a él. Tenía inclinada la cabeza y su alma estaba sumida en un silencio que se asemejaba al de Dios. El Verbo se había hecho carne y aunque todavía invisible para el mundo, habitaba ya entre los hombres a quienes su inmenso amor había venido a rescatar. No era ya solo el Verbo Eterno, era el Niño Jesús, revestido de la apariencia humana y justificando ya el elogio que de Él han hecho todas las generaciones al llamarle: el más hermoso de los hijos de los hombres.'
          ]
        }
      ]
    },
    {
      day: 3,
      dateLabel: '18 Dic',
      dateFull: '18 de diciembre',
      shortTitle: 'Día 3',
      title: 'Consideración del Día Tercero',
      mediaKey: 'dia-3',
      pages: [
        {
          paragraphs: [
            'Así había comenzado su vida encarnada el Niño Jesús. Consideremos el alma gloriosa y el santo cuerpo que había tomado, adorándolos profundamente.',
            'Admirando en primer lugar el alma de ese divino Niño, consideremos en ella la plenitud de su gracia santificadora, la de su ciencia beatífica y por la cual, desde el primer momento de su vida vio la divina Esencia más claramente que todos los ángeles y leyó lo pasado y lo porvenir con todos sus arcanos conocimientos. No supo nunca por adquisición voluntaria nada que no supiese por infusión desde el primer momento de su ser;'
          ]
        },
        {
          paragraphs: [
            'pero Él adoptó todas las enfermedades de nuestra naturaleza a que dignamente podía someterse aun cuando no fuesen necesarias para la grande obra que debía cumplir. Pidámosle que sus divinas facultades suplan la debilidad de las nuestras y les dé nueva energía; que su memoria nos enseñe a recordar sus beneficios; su entendimiento a pensar en Él, a no hacer sino su voluntad, lo que Él quiere y en servicio suyo.',
            'Del alma del Niño Jesús pasemos ahora a su cuerpo, que era un mundo de maravillas, una obra maestra de la mano de Dios. No era, como el nuestro, una traba para el alma, era, por el contrario, un nuevo elemento de santidad.'
          ]
        },
        {
          paragraphs: [
            'Quiso que fuese pequeño y débil como el de todos los niños y sujeto a todas las incomodidades de la infancia, para asemejarse más a nosotros y participar en nuestras humillaciones. El Espíritu Santo formó ese cuerpecito con tal delicadeza y tal capacidad de sentir, que pudiese sufrir hasta el exceso para cumplir la grande obra de nuestra Redención. La belleza de ese cuerpo del Divino Niño fue superior a cuanto se ha imaginado jamás; y la divina sangre que por sus venas empezó a circular desde el momento de su Encarnación, es la que lava todas las manchas del mundo culpable.',
            'Pidámosle que lave las nuestras en el sacramento de la penitencia, para que el día de su dichosa Navidad nos encuentre purificados, perdonados y dispuestos a recibirle con amor y provecho espiritual.'
          ]
        }
      ]
    },
    {
      day: 4,
      dateLabel: '19 Dic',
      dateFull: '19 de diciembre',
      shortTitle: 'Día 4',
      title: 'Consideración del Día Cuarto',
      mediaKey: 'dia-4',
      pages: [
        {
          paragraphs: [
            'Desde el seno de su Madre comenzó el Niño Jesús a poner en práctica su eterna sumisión a Dios, que continuó sin la menor interrupción durante toda su vida. Adoraba a su Eterno Padre, le amaba, se sometía a su voluntad; aceptaba con resignación el estado en que se hallaba, conociendo toda su debilidad, toda su humillación, todas sus incomodidades.',
            '¿Quién de nosotros quisiera retroceder a un estado semejante con el pleno goce de la razón y de la reflexión? ¿Quién pudiera sostener a sabiendas un martirio tan prolongado, tan penoso de todas maneras? Por ahí entró el Divino Niño en su dolorosa y humillante carrera; así empezó a anonadarse delante de su Padre; a enseñarnos lo que Dios merece por parte de su criatura; a expiar nuestro orgullo, origen de todos nuestros pecados y hacernos sentir toda la criminalidad y el desorden de este orgullo.'
          ]
        },
        {
          paragraphs: [
            '¿Deseamos hacer una verdadera oración? Empecemos por formarnos de ella una exacta idea, contemplando al Niño en el seno de su Madre. El Divino Niño ora del modo más excelente. No habla, no medita, ni se deshace en tiernos afectos. Su mismo estado, aceptado con la intención de honrar a Dios es su oración: y en ese estado expresa altamente todo lo que Dios merece, y de qué modo quiere ser adorado por nosotros.',
            'Unámonos a las adoraciones del Niño Dios en el seno de María; unámonos a su profundo abatimiento, y sea este el primer efecto de nuestro sacrificio a Dios, no para ser algo como lo pretende continuamente nuestra vanidad, sino para ser nada, para quedar eternamente consumidos y anonadados, para renunciar a la estimación de nosotros mismos, a todo cuidado de nuestra grandeza, aunque sea espiritual; a todo movimiento de vanagloria. Desaparezcamos a nuestros propios ojos, y que Dios solo sea todo para nosotros.'
          ]
        }
      ]
    },
    {
      day: 5,
      dateLabel: '20 Dic',
      dateFull: '20 de diciembre',
      shortTitle: 'Día 5',
      title: 'Consideración del Día Quinto',
      mediaKey: 'dia-5',
      pages: [
        {
          paragraphs: [
            'Ya hemos visto la vida que llevaba el Niño Jesús en el seno de su purísima Madre; veamos hoy también la vida que llevaba María, durante el mismo espacio de tiempo. Necesidad hay de que nos detengamos en ella si queremos comprender, en cuanto es posible a nuestra limitada capacidad, los sublimes misterios de la Encarnación y el modo como hemos de corresponder a ellos.',
            'María no cesaba de suspirar por el momento en que gozaría de esa visión beatífica terrestre: la faz de Dios encarnado. Estaba a punto de ver aquella faz humana que debía iluminar el cielo durante toda la eternidad. Iba a leer el amor filial en aquellos mismos ojos cuyos rayos debían esparcir para siempre la felicidad en millones de elegidos.'
          ]
        },
        {
          paragraphs: [
            'Iba a ver aquel rostro todos los días, a todas horas, cada instante durante muchos años. Iba a verle en la ignorancia aparente de la infancia, en los encantos particulares de la juventud y en la serenidad reflexiva de la edad madura.',
            'Haría todo lo que quisiese de aquella faz divina: podría estrecharla contra la suya con toda la libertad del amor materno; cubrir de besos los labios que debían pronunciar la sentencia a todos los hombres; contemplarla a su gusto durante su sueño o despierto hasta que la hubiese aprendido de memoria. ¡Cuán ardientemente deseaba ese día!'
          ]
        },
        {
          paragraphs: [
            '¡Tal era la vida de expectativa de María! Era inaudita en sí misma, mas no por eso dejaba de ser el tipo magnífico de toda vida cristiana. No nos contentemos con admirar a Jesús residiendo en María, sino que pensemos que en nosotros también reside por esencia, potencia y presencia. Sí, Jesús nace continuamente en nosotros y de nosotros por las buenas obras que nos hace capaces de cumplir, y por nuestra cooperación a la gracia; por manera que el alma del que se halla en gracia es un seno perpetuo de María, un Belén interior sin fin.',
            'Después de la comunión, Jesús habita en nosotros, durante algunos instantes, real y sustancialmente como Dios y como hombre, porque el mismo Niño que estaba en María está también en el Santísimo Sacramento. ¿Qué es todo eso sino una participación de la vida de María durante esos maravillosos meses y una expectativa tan llena de delicias como la suya?'
          ]
        }
      ]
    },
    {
      day: 6,
      dateLabel: '21 Dic',
      dateFull: '21 de diciembre',
      shortTitle: 'Día 6',
      title: 'Consideración del Día Sexto',
      mediaKey: 'dia-6',
      pages: [
        {
          paragraphs: [
            'Jesús había sido concebido en Nazaret, domicilio de José y María, y allí era de creerse que había de nacer, según todas las probabilidades. Mas Dios lo tenía dispuesto de otra manera y los profetas habían anunciado que el Mesías nacería en Belén de Judá, ciudad de David.',
            'Para que se cumpliera esta predicción, Dios se sirvió de un medio que no parecía tener ninguna relación con este objeto, a saber: la orden dada por el emperador Augusto de que todos los súbditos del Imperio Romano se empadronasen en el lugar de donde eran originarios. María y José, como descendientes que eran de David, no estaban dispensados de ir a Belén; y ni la situación de la Virgen Santísima, ni la necesidad en que estaba José del trabajo diario que le aseguraba la subsistencia, pudo eximirles de este largo y penoso viaje, en la estación más rigurosa e incómoda del año.'
          ]
        },
        {
          paragraphs: [
            'No ignoraba Jesús en qué lugar debía nacer, e inspira a sus padres que se entreguen a la Providencia, y que de esta manera concurran inconscientemente a la ejecución de sus designios. Almas interiores: observad este manejo del Divino Niño, porque es el más importante de la vida espiritual: aprended que quien se haya entregado a Dios ya no ha de pertenecerse a sí mismo, ni ha de querer a cada instante sino lo que Dios quiera para él, siguiéndole ciegamente aun en las cosas exteriores, tales como el cambio de lugar donde quiera que le plazca conducirle.',
            'Ocasión tendréis de observar esta dependencia y esta fidelidad inviolable en toda la vida de Jesucristo y este es el punto sobre el cual se han esmerado en imitarle los santos y las almas verdaderamente interiores, renunciando absolutamente a su propia voluntad.'
          ]
        }
      ]
    },
    {
      day: 7,
      dateLabel: '22 Dic',
      dateFull: '22 de diciembre',
      shortTitle: 'Día 7',
      title: 'Consideración del Día Séptimo',
      mediaKey: 'dia-7',
      pages: [
        {
          paragraphs: [
            'Representémonos el viaje de María y José hacia Belén, llevando consigo, aún no nacido, al Creador del Universo, hecho hombre. Contemplemos la humildad y la obediencia de ese Divino Niño, que aunque de raza judía y habiendo amado durante siglos a su pueblo con una predilección inexplicable obedece así a un príncipe extranjero que forma el censo de población de su provincia, como si hubiese para Él en esa circunstancia algo que le halagase, y quisiese apresurarse a aprovechar la ocasión de hacerse empadronar oficial y auténticamente como súbdito en el momento en que venía al mundo.',
            '¿No es extraño que la humillación, que causa tan invencible repugnancia a la criatura, parezca ser la única cosa creada que tenga atractivos para el Creador? ¿No nos enseñará la humildad de Jesús a amar esa hermosa virtud?'
          ]
        },
        {
          paragraphs: [
            '¡Ah! Que llegue el momento en que aparezca el deseado de las naciones, porque todo clama por ese feliz acontecimiento. El mundo sumido en la oscuridad y en el malestar, buscando y no encontrando el alivio de sus males, suspira por su libertador. El anhelo de José y la expectativa de María, son cosas que no puede explicar el lenguaje humano. El Padre Eterno se halla, si nos es lícito emplear esta expresión, adorablemente impaciente por dar a su Hijo único al mundo y verle ocupar su puesto entre las criaturas visibles. El Espíritu Santo arde en deseos de presentar a la luz del día esa santa humanidad tan bella y que Él mismo ha formado con tan especial y divino esmero.',
            'En cuanto al Divino Niño, objeto de tantos anhelos, recordemos que hacia nosotros avanza lo mismo que hacia Belén. Apresuremos con nuestro deseo el momento de su llegada; purifiquemos nuestras almas para que sean su mística morada y nuestros corazones para que sean su mansión terrenal; que nuestros actos de mortificación y desprendimiento «preparen los caminos del Señor y hagan rectos sus senderos».'
          ]
        }
      ]
    },
    {
      day: 8,
      dateLabel: '23 Dic',
      dateFull: '23 de diciembre',
      shortTitle: 'Día 8',
      title: 'Consideración del Día Octavo',
      mediaKey: 'dia-8',
      pages: [
        {
          paragraphs: [
            'Llegan a Belén José y María, buscando hospedaje en los mesones; pero no lo encuentran, ya por hallarse todos ocupados, ya porque se les desechase a causa de su pobreza. Empero, nada puede turbar la paz interior de los que están fijos en Dios. Si José experimentaba tristeza cuando era rechazado de casa en casa, porque pensaba en María y en el Niño, sonreíase también con santa tranquilidad cuando fijaba la mirada en su casta esposa.',
            'El Niño, aún no nacido, regocijábase de aquellas negativas, que eran el preludio de sus humillaciones venideras. Cada voz áspera, el ruido de cada puerta que se cerraba ante ellos, era una dulce melodía para sus oídos. Eso era lo que había venido a buscar. El deseo de esas humillaciones era lo que había contribuido a hacerle tomar la forma humana.'
          ]
        },
        {
          paragraphs: [
            '¡Oh Divino Niño de Belén! Esos días que tantos han pasado en fiestas y diversiones o descansando muellemente en cómodas y ricas mansiones, han sido para vuestros padres un día de fatiga y vejaciones de toda clase. ¡Ay! El espíritu de Belén es el de un mundo que ha olvidado a Dios. ¿Cuántas veces no ha sido también el nuestro?',
            '¿No cerramos continuamente con ruda ignorancia la puerta a los llamamientos de Dios que nos solicita a convertirnos, o a santificarnos o a conformarnos con su voluntad? ¿No hacemos mal uso de nuestras penas, desconociendo su carácter celestial, aunque cada uno a su modo lo lleva grabado en sí? Dios viene a nosotros muchas veces en la vida, pero no conocemos su faz. No le conocemos sino cuando nos vuelve la espalda y se aleja después de nuestra negativa.'
          ]
        },
        {
          paragraphs: [
            'Pónese el sol del 24 de diciembre detrás de los tejados de Belén y sus últimos rayos doran la cima de las rocas escarpadas que le rodean. Hombres groseros codean rudamente al Señor en las calles de aquella aldea oriental y cierran sus puertas al ver a su Madre.',
            'La bóveda de los cielos aparece purpurina por encima de aquellas colinas frecuentadas por los pastores. Las estrellas van apareciendo una tras otra. Algunas horas más y aparecerá el Verbo Eterno.'
          ]
        }
      ]
    },
    {
      day: 9,
      dateLabel: '24 Dic',
      dateFull: '24 de diciembre',
      shortTitle: 'Día 9',
      title: 'Consideración del Día Noveno',
      mediaKey: 'dia-9',
      pages: [
        {
          paragraphs: [
            'La noche ha cerrado del todo en las campiñas de Belén. Desechados por los hombres y viéndose sin abrigo, María y José han salido de la inhospitalaria población y se han refugiado en una gruta que se encontraba al pie de la colina. Seguía a la Reina de los ángeles el jumento que les había servido de humilde cabalgadura durante el viaje y en aquella cueva hallaron un manso buey, dejado allí probablemente por alguno de los caminantes que habían ido a buscar hospedaje en la ciudad.',
            'El Divino Niño, desconocido por sus criaturas racionales, va a tener que acudir a las irracionales para que calienten con su tibio aliento la atmósfera helada de esa noche de invierno y le manifiesten con esto su humilde actitud, el respeto y la adoración que le había negado Belén. La rojiza linterna que José tenía en la mano iluminaba tenuemente ese pobrísimo recinto, ese pesebre lleno de paja, que es figura profética de las maravillas del altar y de la íntima y prodigiosa unión eucarística que Jesús ha de contraer con los hombres.'
          ]
        },
        {
          paragraphs: [
            'María está en adoración en medio de la gruta, y así van pasando silenciosamente las horas de esa noche llena de misterio. Pero ha llegado la medianoche y de repente vemos dentro de ese pesebre poco antes vacío, al Divino Niño esperado, vaticinado, deseado durante cuatro mil años con tan inefables anhelos. A sus pies se postra su Santísima Madre en los transportes de una adoración de la cual nada puede dar idea. José también se le acerca y le rinde el homenaje con que inaugura su misterioso e imponderable oficio de padre putativo del Redentor de los hombres.',
            'La multitud de ángeles que descienden del cielo a contemplar esa maravilla sin par, deja estallar su alegría y hace vibrar en los aires las armonías de ese «Gloria in excelsis», que es el eco de adoración que se produce en torno del trono del Altísimo, hecha perceptible por un instante a los oídos de la pobre tierra.'
          ]
        },
        {
          paragraphs: [
            'Convocados por ellos, vienen en tropel los pastores de la comarca a adorar al «recién nacido» y a presentarle sus humildes ofrendas. Ya brilla en Oriente la misteriosa estrella de Jacob; y ya se pone en marcha hacia Belén la caravana espléndida de los Reyes Magos, que dentro de pocos días vendrán a depositar a los pies del Divino Niño el oro, el incienso y la mirra, que son símbolos de la caridad, de la oración y de la mortificación.',
            '¡Oh, adorable Niño! Nosotros también, los que hemos hecho esta novena, para prepararnos al día de vuestra Navidad, queremos ofreceros nuestra pobre adoración; ¡no la rechacéis!, venid a nuestras almas, venid a nuestros corazones llenos de amor. Encended en ellos la devoción a vuestra santa infancia, no intermitente y solo circunscrita al tiempo de vuestra Navidad, sino siempre y en todos los tiempos; devoción que fielmente practicada y celosamente propagada, nos conduzca a la vida eterna, librándonos del pecado y sembrando en nosotros todas las virtudes cristianas.'
          ]
        }
      ]
    }
  ];

  const oracionVirgen = {
    id: 'virgen',
    title: 'Oración a la Santísima Virgen',
    shortTitle: 'Santísima Virgen',
    mediaKey: 'virgen',
    pages: [
      {
        paragraphs: [
          'Soberana María, que por vuestras grandes virtudes y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya, os suplico que vos misma preparéis y dispongáis mi alma, y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado Hijo.',
          '¡Oh dulcísima Madre! Comunicadme algo del profundo recogimiento y divina ternura con que le aguardasteis vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad. Amén.'
        ],
        note: 'Se rezan tres Avemarías.'
      }
    ]
  };

  const oracionSanJose = {
    id: 'san-jose',
    title: 'Oración a San José',
    shortTitle: 'San José',
    mediaKey: 'san-jose',
    pages: [
      {
        paragraphs: [
          '¡Oh santísimo José, esposo de María y padre adoptivo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan altos ministerios y os adornó con todos los dones proporcionados a tan excelente grandeza.',
          'Os ruego, por el amor que tuvisteis al Divino Niño, me abraséis en fervorosos deseos de verle y recibirle sacramentalmente, mientras en su divina Esencia le veo y le gozo en el cielo. Amén.'
        ],
        note: 'Se rezan un Padre Nuestro, un Avemaría y un Gloria.'
      }
    ]
  };

  const gozos = {
    id: 'gozos',
    title: 'Los Gozos',
    shortTitle: 'Los Gozos',
    mediaKey: 'gozos',
    coroIntro: 'Dulce Jesús mío, mi Niño adorado',
    coro: 'Ven a nuestras almas, ven no tardes tanto.',
    // Cada estrofa admite un campo opcional `mediaKey` (ej. 'gozo-1' .. 'gozo-12').
    // Si es null, utiliza la escena general 'gozos' sin reiniciar el video.
    estrofas: [
      {
        number: 1,
        mediaKey: null,
        lines: [
          '¡Oh, Sapiencia suma del Dios soberano,',
          'que a infantil alcance te rebajas sacro!',
          '¡Oh, Divino Niño, ven para enseñarnos',
          'la prudencia que hace verdaderos sabios!'
        ]
      },
      {
        number: 2,
        mediaKey: null,
        lines: [
          '¡Oh, Adonaí potente que a Moisés hablando,',
          'de Israel al pueblo diste los mandatos!',
          '¡Ah, ven prontamente para rescatarnos,',
          'y que un niño débil muestre fuerte el brazo!'
        ]
      },
      {
        number: 3,
        mediaKey: null,
        lines: [
          '¡Oh, raíz sagrada de Jesé que en lo alto',
          'presentas al orbe tu fragante nardo!',
          'Dulcísimo Niño que has sido llamado',
          'Lirio de los valles, Bella flor del campo.'
        ]
      },
      {
        number: 4,
        mediaKey: null,
        lines: [
          'Llave de David que abre al desterrado',
          'las cerradas puertas del regio palacio.',
          '¡Sácanos, oh Niño, con tu blanca mano,',
          'de la cárcel triste que labró el pecado!'
        ]
      },
      {
        number: 5,
        mediaKey: null,
        lines: [
          '¡Oh, lumbre de Oriente, sol de eternos rayos,',
          'que entre las tinieblas tu esplendor veamos!',
          'Niño tan precioso, dicha del cristiano,',
          'luzca la sonrisa de tus dulces labios.'
        ]
      },
      {
        number: 6,
        mediaKey: null,
        lines: [
          'Espejo sin mancha, santo de los santos,',
          'sin igual imagen del Dios soberano.',
          '¡Borra nuestras culpas, salva al desterrado',
          'y en forma de niño, da al mísero amparo!'
        ]
      },
      {
        number: 7,
        mediaKey: null,
        lines: [
          'Rey de las naciones, Emmanuel preclaro,',
          'de Israel anhelo, Pastor del rebaño.',
          '¡Niño que apacientas con suave cayado',
          'ya la oveja arisca, ya el cordero manso!'
        ]
      },
      {
        number: 8,
        mediaKey: null,
        lines: [
          'Ábranse los cielos y llueva de lo alto',
          'bienhechor rocío como riego santo.',
          '¡Ven hermoso Niño, ven Dios humanado!',
          'Luce, Dios estrella; brota, flor del campo.'
        ]
      },
      {
        number: 9,
        mediaKey: null,
        lines: [
          'Ven, que ya María previene sus brazos,',
          'do su niño vean, en tiempo cercano.',
          'Ven, que ya José, con anhelo sacro,',
          'se dispone a hacerse de tu amor sagrario.'
        ]
      },
      {
        number: 10,
        mediaKey: null,
        lines: [
          'Del débil auxilio, del doliente amparo,',
          'consuelo del triste, luz del desterrado.',
          'Vida de mi vida, mi dueño adorado,',
          'mi constante amigo, mi divino hermano.'
        ]
      },
      {
        number: 11,
        mediaKey: null,
        lines: [
          'Véante mis ojos, de ti enamorados,',
          'bese ya tus plantas, bese ya tus manos.',
          'Prosternado en tierra, te tiendo los brazos,',
          'y aún más que mis frases, te dice mi llanto.'
        ]
      },
      {
        number: 12,
        mediaKey: null,
        lines: [
          'Ven, Salvador nuestro, por quien suspiramos,',
          'ven a nuestras almas, ven, no tardes tanto.'
        ]
      }
    ]
  };

  const oracionNinoJesus = {
    id: 'nino-jesus',
    title: 'Oración al Niño Jesús',
    shortTitle: 'Niño Jesús',
    mediaKey: 'nino-jesus',
    pages: [
      {
        paragraphs: [
          'Acordaos, ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos vuestros devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: «Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado». Llenos de confianza en Vos, ¡oh Jesús, que sois la misma verdad!, venimos a exponeros toda nuestra miseria.',
          'Ayudadnos a llevar una vida santa, para conseguir una eternidad bienaventurada. Concedednos, por los méritos infinitos de vuestra encarnación y de vuestra infancia, la gracia de la cual necesitamos tanto. Nos entregamos a Vos, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza, y de que en virtud de vuestra divina promesa acogeréis y despacharéis favorablemente nuestra súplica. Amén.'
        ]
      }
    ]
  };

  const cierre = {
    id: 'cierre',
    title: 'Cierre de la Novena',
    shortTitle: 'Cierre',
    mediaKey: 'cierre',
    message: 'Que la luz del Niño Jesús ilumine este hogar y nos acompañe en paz y alegría.',
    note: 'Villancicos y compartir en familia.'
  };

  /**
   * Versión Bíblica / Narrativa de las consideraciones (Días 1 al 9).
   * Alineada escena por escena con las ilustraciones y animaciones de `assets/img/` y `assets/video/`.
   * Mantiene la misma estructura editorial en párrafos justificados sin guiones.
   */
  const diasBiblica = [
    {
      day: 1,
      dateLabel: '16 Dic',
      dateFull: '16 de diciembre',
      shortTitle: 'Día 1',
      title: 'Día Primero · La promesa del Redentor',
      mediaKey: 'dia-1',
      pages: [
        {
          paragraphs: [
            'Desde antes de la creación del mundo, Dios pensó en nosotros con amor infinito. Aunque el pecado trajo sombras y distancia, el Señor no abandonó a la humanidad: prometió enviar un Salvador que devolviera la esperanza a la tierra. Como la estrella que rasga la noche y derrama su luz sobre el humilde pesebre de Belén, así brilló la promesa divina a lo largo de los siglos, guiando a un pueblo que aguardaba con fe al Mesías anunciado por los profetas.',
            'En este primer día de la novena, dispongamos nuestro corazón en silencio para recibir esa misma luz. Pidamos al Niño Jesús que ilumine los rincones de nuestra vida y de nuestra familia que necesitan paz, reconciliación y consuelo, y preparemos con humildad el pesebre interior de nuestra alma para acoger su venida.'
          ]
        }
      ]
    },
    {
      day: 2,
      dateLabel: '17 Dic',
      dateFull: '17 de diciembre',
      shortTitle: 'Día 2',
      title: 'Día Segundo · La Anunciación a María',
      mediaKey: 'dia-2',
      pages: [
        {
          paragraphs: [
            'En el pequeño pueblo de Nazaret, Dios envió al arcángel Gabriel a visitar a una joven humilde y llena de gracia llamada María. «Alégrate, llena de gracia, el Señor está contigo», le saludó el mensajero celestial, anunciándole que había sido elegida para ser la Madre del Hijo de Dios. Ante un misterio tan grande, María escuchó con serenidad y respondió con un «sí» generoso y valiente: «He aquí la esclava del Señor; hágase en mí según tu palabra» (Lucas 1, 26-38).',
            'En ese instante silencioso, el Verbo eterno se hizo carne y comenzó a habitar entre nosotros. Aprendamos de la Virgen María a escuchar la voz de Dios en lo cotidiano, a confiar cuando no comprendemos todo y a responder con humildad y disponibilidad a lo que el Señor nos pide.'
          ]
        }
      ]
    },
    {
      day: 3,
      dateLabel: '18 Dic',
      dateFull: '18 de diciembre',
      shortTitle: 'Día 3',
      title: 'Día Tercero · La Visitación a Santa Isabel',
      mediaKey: 'dia-3',
      pages: [
        {
          paragraphs: [
            'Apenas recibió el anuncio del ángel, María no se encerró en sí misma: salió apresurada por las montañas de Judea para acompañar y servir a su prima Isabel, que en su ancianidad también esperaba un hijo por obra de Dios. Al oír el saludo de María, el niño saltó de gozo en el seno de Isabel, y la casa entera se llenó de alegría y alabanza al Señor (Lucas 1, 39-56).',
            'Aquel abrazo entre las dos madres nos recuerda que quien lleva a Jesús en su corazón siempre busca salir al encuentro de los demás. En esta Navidad, que nuestra fe se traduzca en cercanía, palabras amables y gestos concretos de servicio hacia quienes nos rodean, especialmente hacia quienes más necesitan compañía y aliento.'
          ]
        }
      ]
    },
    {
      day: 4,
      dateLabel: '19 Dic',
      dateFull: '19 de diciembre',
      shortTitle: 'Día 4',
      title: 'Día Cuarto · El sueño de San José',
      mediaKey: 'dia-4',
      pages: [
        {
          paragraphs: [
            'En la quietud de la noche, mientras José descansaba en su taller de carpintería con el corazón lleno de preguntas, un ángel del Señor se le apareció en sueños y le dijo: «José, hijo de David, no temas recibir a María, tu esposa, porque lo que en ella ha sido concebido es obra del Espíritu Santo». Al despertar, José no dudó ni puso condiciones: obedeció en silencio, cuidó de María y asumió con amor la misión de ser padre en la tierra para Jesús (Mateo 1, 18-25).',
            'La fe de San José es firme, callada y protectora. Pidámosle hoy que nos enseñe a vencer nuestros temores con confianza en Dios, a proteger la unión de nuestro hogar y a cumplir con fidelidad y sencillez nuestras responsabilidades de cada día.'
          ]
        }
      ]
    },
    {
      day: 5,
      dateLabel: '20 Dic',
      dateFull: '20 de diciembre',
      shortTitle: 'Día 5',
      title: 'Día Quinto · Preparación del viaje en Nazaret',
      mediaKey: 'dia-5',
      pages: [
        {
          paragraphs: [
            'Por aquellos días salió un decreto del emperador Augusto ordenando que todos se empadronaran en la ciudad de sus antepasados. Aunque el momento del nacimiento estaba cerca, María y José acataron la orden con paz y prepararon lo indispensable en la puerta de su sencilla casa de Nazaret: unas mantas, algo de alimento y el humilde burrito que habría de llevar a la Madre del Salvador.',
            'Sin lujos ni quejas, emprendieron un camino exigente sabiendo que la mano de la Providencia guiaba sus pasos hacia Belén, donde los profetas habían anunciado que nacería el Mesías. Así también nosotros preparemos nuestro corazón con sencillez, desprendiéndonos de lo innecesario para caminar ligeros y alegres hacia el encuentro con el Niño Dios.'
          ]
        }
      ]
    },
    {
      day: 6,
      dateLabel: '21 Dic',
      dateFull: '21 de diciembre',
      shortTitle: 'Día 6',
      title: 'Día Sexto · El camino hacia Belén',
      mediaKey: 'dia-6',
      pages: [
        {
          paragraphs: [
            'El viaje de Nazaret a Belén fue largo y fatigoso, por senderos pedregosos y noches frías bajo el cielo estrellado. Con ternura incansable, José guiaba el paso del burrito sosteniendo en alto su farol para alumbrar el camino de María, que guardaba en silencio el mayor tesoro del universo. Cada etapa del recorrido era sostenida por el amor, la paciencia y la oración.',
            'A lo largo de la vida también atravesamos caminos empinados y noches de cansancio. Que la imagen de la Sagrada Familia peregrinando unida nos fortalezca para caminar con esperanza, sostenernos mutuamente en familia y ser luz unos para otros cuando el sendero se hace difícil.'
          ]
        }
      ]
    },
    {
      day: 7,
      dateLabel: '22 Dic',
      dateFull: '22 de diciembre',
      shortTitle: 'Día 7',
      title: 'Día Séptimo · La búsqueda de posada',
      mediaKey: 'dia-7',
      pages: [
        {
          paragraphs: [
            'Al llegar a Belén con la noche encima, el pueblo estaba colmado de viajeros. José llamó con humildad a una puerta tras otra pidiendo un rincón para descansar, pero las respuestas eran siempre negativas: no había lugar para ellos en la posada (Lucas 2, 7). Sin rencor ni amargura, José y María permanecieron en paz, confiando en que Dios abriría el refugio adecuado.',
            'Cuántas veces también hoy Jesús toca a nuestra puerta en el rostro del pobre, del enfermo, del cansado o del que necesita perdón. Preguntémonos con sinceridad en este día si en nuestro hogar y en nuestro corazón hay un espacio verdadero y generoso para acoger al Niño que viene.'
          ]
        }
      ]
    },
    {
      day: 8,
      dateLabel: '23 Dic',
      dateFull: '23 de diciembre',
      shortTitle: 'Día 8',
      title: 'Día Octavo · La llegada a la humilde gruta',
      mediaKey: 'dia-8',
      pages: [
        {
          paragraphs: [
            'Lejos del bullicio de la ciudad, al pie de la colina, José y María encontraron refugio en una humilde gruta utilizada por los pastores. A la luz tibia del farol, descubrieron un sencillo pesebre lleno de paja y la compañía silenciosa de un manso buey. Allí, donde el mundo no miraba, Dios dispuso el primer palacio para su Hijo amado.',
            'El Señor no eligió mármoles ni riquezas para entrar en la historia humana: eligió la pobreza, el silencio y la cercanía de los sencillos. Que esta víspera nos ayude a valorar lo verdaderamente esencial: la presencia de Dios, el calor del hogar y la gratitud por las cosas pequeñas que llenan la vida de sentido.'
          ]
        }
      ]
    },
    {
      day: 9,
      dateLabel: '24 Dic',
      dateFull: '24 de diciembre',
      shortTitle: 'Día 9',
      title: 'Día Noveno · El Nacimiento del Niño Jesús',
      mediaKey: 'dia-9',
      pages: [
        {
          paragraphs: [
            'Llegó por fin la noche santa. En el silencio profundo de la gruta, bajo el resplandor de la estrella de Belén, María dio a luz a su Hijo primogénito, lo envolvió en pañales y lo recostó con infinito amor en el pesebre. Junto a ella, José contemplaba en adoración al Niño tan esperado, mientras el buey y el burro acompañaban con su quietud aquel misterio de ternura.',
            'En los campos vecinos, los ángeles anunciaron la gran alegría: «Hoy les ha nacido un Salvador, que es el Mesías, el Señor» (Lucas 2, 11). Llenos de sencillez, los pastores se acercaron de prisa para adorar al recién nacido y ofrecerle lo mejor que tenían.'
          ]
        },
        {
          paragraphs: [
            '¡Oh dulcísimo Niño de Belén! Hoy también nuestra familia se acerca a tu pesebre para adorarte con gratitud. No te ofrecemos oro ni riquezas, sino nuestro corazón abierto, nuestras alegrías, nuestras luchas y el deseo sincero de amarnos mejor.',
            'Quédate con nosotros no solo en esta Nochebuena, sino todos los días del año: bendice este hogar, protege a nuestros seres queridos y haz que tu paz y tu luz permanezcan vivas siempre en nuestras almas. Amén.'
          ]
        }
      ]
    }
  ];

  global.NOVENA_DATA = Object.freeze({
    // 'image-first' prioriza assets/img/*.jpg sobre assets/video/*.mp4; cambiar a 'video-first' para priorizar video.
    mediaPriority: 'image-first',
    // Versión de texto por defecto: 'biblica' (alineada con las 9 imágenes/videos) o 'clasica' (Larrea / Madre María Ignacia).
    defaultTextVersion: 'biblica',
    media: media,
    oracionTodosLosDias: oracionTodosLosDias,
    dias: dias,
    diasBiblica: diasBiblica,
    oracionVirgen: oracionVirgen,
    oracionSanJose: oracionSanJose,
    gozos: gozos,
    oracionNinoJesus: oracionNinoJesus,
    cierre: cierre
  });
})(window);
