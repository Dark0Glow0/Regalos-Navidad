{
/* ====== AQUÍ SE CAMBIA TODO: una entrada por persona ======
   La llave es la palabra secreta, en minúsculas y sin tildes.
   Las fotos van en fotos/(persona)/ con los nombres 1.jpg, 2.jpg y 3.jpg. Si falta una, sale una cámara.
   Cada regalo es una foto {foto, cancion, pie, carta} o una {playlist}.
   Si la foto es horizontal, agrega ancha:true y se ve completa.
   cancion.audio: archivo mp3. cancion.url: enlace de Spotify. Sin audio suena una cajita musical. */
const personas = {
  estrella: {
    titulo: 'Feliz Navidad, mamá',
    mensaje: 'Este árbol es tuyo. Abajo te dejé cuatro regalos hechos con cariño.',
    colores: {cielo:'#5b1224',cielo2:'#a83442',nieve:'#fff3ea',sombra:'#edcfc6',a:'#ffd166',b:'#ff8a75',c:'#9be8d3'},
    arbol:'#1c7a54', esferas:['#f2b84b','#fff0dc','#e8505b'], luces:['#ffd98a','#ff9d7a','#fff4dc','#9be8d3'], cajas:[['#d8404b','#ffe1a3'],['#f4e3cd','#b3243a'],['#e3a535','#8c2030'],['#2a8a66','#ffe9c9']],
    regalos: [
      {foto:'fotos/mama/1.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tu huasito, 2011', carta:'Querida mamá:\n\nGracias por todo lo que has hecho por mí, por siempre apoyarme en mis sueños y ayudarme en todo.\n\nAunque a veces sea un enojón, siempre te voy a amar.'},
      {foto:'fotos/mama/2.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Los tres juntos, 2011', firma:'Benjamín', carta:'Gracias por darme una linda familia y por estar siempre para mí y para mi hermana. Por cuidarnos y dar todo de ti para sacarnos adelante, pagando mi universidad y todo eso.\n\nYo sé que a veces soy flojo, pero siempre he tratado de dar todo de mí, para demostrarte que si tú das todo, yo también puedo darlo todo.'},
      {foto:'fotos/mama/3.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tú y mi papá', firma:'Dark0Glow0', carta:'Gracias por estar siempre junto a mi papá y por darme la oportunidad de cumplir mi sueño: estudiar mi carrera, algo que casi nadie conoce.\n\nEsta carta no te la firma tu hijo, sino el developer y programador que soy hoy.\n\nEspero que cada día te sientas orgullosa de mis notas y de todo el esfuerzo que le pongo a la universidad, igual que cuando trabajaba y estudiaba a la vez.'},
      {foto:'fotos/mama/4.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Los cuatro en la playa', firma:'Benjamín Bravo /dev', carta:'Para finalizar, te hablo como tu hijo, como el developer en que me he transformado y como el adulto que soy hoy.\n\nPorque tú me enseñaste a ser un adulto responsable, a saber llevar mis cargos y a darlo todo. Por más que haya gente que critique mi carrera, tú nunca lo has hecho y siempre me has apoyado.\n\nTe lo agradezco de corazón. Gracias por ser tú mi mamá.\n\nFeliz Navidad, mamá. Te amo.'}
    ]
  },
  reno: {
    titulo: 'Feliz Navidad, papá',
    mensaje: 'Este árbol es tuyo. Abajo te dejé cuatro regalos para que los abras con calma.',
    colores: {cielo:'#0c2f3f',cielo2:'#1f6a78',nieve:'#f2fbfb',sombra:'#c3dfe2',a:'#ffc857',b:'#ff6f59',c:'#a5ecff'},
    arbol:'#e6eef0', esferas:['#d63a3a','#e0a63a','#2b7f95'], luces:['#ffcf70','#ff7d66','#ffffff','#8fe6ff'], cajas:[['#c9343c','#fff1d6'],['#1d5a70','#ffc857'],['#e0a63a','#0c2f3f'],['#f2f7f7','#d63a3a']],
    regalos: [
      {foto:'fotos/papa/1.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tú y yo', firma:'Benjamín', carta:'Querido papá:\n\nGracias por enseñarme a ser el hombre que soy hoy. Gracias por cuidarme y por todo lo que aprendí de ti desde chico, como la pasión por el fútbol y por ese equipo del que compartimos los colores.\n\nJunto a mi mamá me has enseñado lo que es ser responsable, y han creado esta linda familia.'},
      {foto:'fotos/papa/2.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'La familia completa', firma:'Benjamín', carta:'Gracias por haberme criado junto a mi mamá y por formar esta linda familia. Por darlo todo siempre en el negocio, para que yo salga adelante en mi futuro.\n\nMe has apoyado en todo, incluso sabiendo lo difícil que es la carrera que elegí. Estuviste en toda mi etapa escolar y sigues estando ahora que soy un adulto joven.'},
      {foto:'fotos/papa/3.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tú y mi mamá', firma:'Dark0Glow0', carta:'Papá, esta carta te la escribo como developer.\n\nDetrás de cada proyecto que programo está lo que aprendí mirándote trabajar: darlo todo, aunque cueste.\n\nGracias por confiar en mí y en una carrera que casi nadie conoce. Espero que cada nota y cada proyecto que saco adelante te hagan sentir orgulloso, porque una parte de eso también es tuya.'},
      {foto:'fotos/papa/4.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Abrazo de cuatro', firma:'Benjamín Bravo /dev', carta:'Gracias por todo lo que has dado por mí, por tu esfuerzo y tu sacrificio para que yo estudie y sea un adulto.\n\nA veces soy flojo y tengo la pieza desordenada, pero frente al computador lo doy todo, aunque ustedes no lo vean. Se me va el tiempo ahí para sacar mi futuro adelante y después darle todo a esta familia. Ojalá estén orgullosos.\n\nGracias por el cariño que siempre me has tenido y por el amor al equipo que nos une.\n\nFeliz Navidad, papá. Te amo.'}
    ]
  },
  campana: {
    titulo: 'Feliz Navidad, Constanza',
    placa: 'mi hermana', // en la bola dice "Para ..."
    mensaje: 'Este árbol es tuyo. Abre los regalos de a uno, sin trampa.',
    colores: {cielo:'#4a1546',cielo2:'#b23f7c',nieve:'#fff1f7',sombra:'#eec6dc',a:'#ffe27a',b:'#ff9ac1',c:'#8ff0dc'},
    arbol:'#f07fae', esferas:['#ffe08a','#fff4fa','#58cfb8'], luces:['#ffe79a','#ffffff','#9ff5e2','#ffb3d6'], cajas:[['#ffd25e','#b23f7c'],['#8a3d9c','#ffd9ee'],['#4fc4ad','#fff4fa'],['#e2508f','#ffe79a']],
    regalos: [
      {foto:'fotos/constanza/1.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Tú y la Martina', firma:'Benjamín', carta:'Querida Constanza:\n\nGracias por ser la persona que me entretuvo tanto tiempo y una amiga tan grande para mi corazón, además de la hermana que eres. Te quiero demasiado, desde el alma.\n\nPerdón por lo poco. Yo sé que tú me pudiste comprar algo y yo no, por ser un comprador compulsivo. Pero por lo menos te doy mi amor, demostrándotelo con lo que he estudiado y haciéndote algo bonito.'},
      {foto:'fotos/constanza/2.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Un 18 de septiembre, 2012', firma:'Benjamín', carta:'Gracias por estar siempre a mi lado, apoyándome como hermana.\n\nYo sé que a veces nos molestamos, nos decimos tonteras y parece que nos odiamos, pero en el fondo no es así. Siempre nos vamos a apoyar el uno al otro.\n\nSiempre te voy a querer, te voy a amar y te voy a cuidar como nunca.'},
      {foto:'fotos/constanza/3.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Esa carita', firma:'Dark0Glow0', carta:'Hermana, esta te la escribo como developer, como alguien que estudió algo complicado que casi nadie entiende.\n\nTal vez me digan que no hay campo, que en Chile no existe nada de esto y que de qué voy a vivir. Pero así también te demuestro que uno puede estudiar lo que ama.\n\nNo estudies algo por obligación, solo porque te dé plata. Estudia lo que amas y lo que sueñas.'},
      {foto:'fotos/constanza/4.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Los de siempre, 2011', firma:'Benjamín Bravo /dev', carta:'Como ya te comenté, no estudies algo que no te apetezca. Se te vienen momentos difíciles: la universidad no es fácil. Yo siento que es más fácil que el colegio, pero nunca hay que confiarse.\n\nEn cada paso que des voy a estar ahí para ti, como el hermano mayor que soy.\n\nTe quiero, te aprecio y te adoro con el alma. Perdón por lo poco, y espero que lo disfrutes.\n\nFeliz Navidad, hermana. Te amo.'}
    ]
  },
  trineo: {
    titulo: 'Feliz Navidad, tata',
    mensaje: 'Este árbol es tuyo. Abajo te dejé cuatro regalos para que los abras con calma.',
    colores: {cielo:'#0f3a2c',cielo2:'#2f7d58',nieve:'#fbf6e6',sombra:'#dcd9bd',a:'#ffd166',b:'#ff7d66',c:'#ffe9c2'},
    arbol:'#e2a52f', esferas:['#c4313a','#fff4dc','#1f7a5c'], luces:['#fff0c0','#ff8a70','#ffffff','#b6f0c8'], cajas:[['#c4313a','#fff1d6'],['#fff1d6','#1f7a5c'],['#1f7a5c','#ffd166'],['#8c2030','#ffd166']],
    regalos: [
      {foto:'fotos/tata/1.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'La familia reunida', firma:'Benjamín', carta:'Querido tata:\n\nGracias por enseñarme y cuidarme siempre, junto a mi abuelita, desde que era chico. Gracias por estar para mí y darme mi lugar.\n\nTal vez ya no compartimos la misma pasión por el equipo, aunque en algún tiempo sí lo hicimos. Pero tú sabes que siempre te voy a querer y te voy a amar con todo mi corazón.'},
      {foto:'fotos/tata/2.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tú, mi abuelita y los mariachis', firma:'Benjamín', carta:'Gracias por enseñarme lo que es amar, junto a mi abuelita, por el tiempo que pasaron y el tiempo que están juntos.\n\nYo sé que a veces no paso mucho tiempo contigo, aunque vivamos en la misma casa. Pero siempre voy a estar para ti, para todo, como tú siempre has estado para mí.'},
      {foto:'fotos/tata/3.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Paseo familiar', firma:'Dark0Glow0', carta:'Ahora te hablo como developer, como alguien que pasa encerrado en su pieza programando.\n\nSiempre es bueno salir y encontrar a alguien sentado en la mesa que me acompañe, aunque sea un rato.\n\nEsos son los momentos que más disfruto junto a ti, tata: tomarnos un té, comernos un plato de comida o cocinar juntos.'},
      {foto:'fotos/tata/4.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Con la Isidora y la Jose', firma:'Benjamín Bravo /dev', carta:'Gracias por demostrarme lo que es formar una familia: estar siempre unidos, apoyarnos entre todos y mantenerse feliz frente a todo.\n\nFeliz Navidad, tata. Te amo.'}
    ]
  },
  galleta: {
    titulo: 'Feliz Navidad, Nina',
    mensaje: 'Este árbol es tuyo. Abajo te dejé cuatro regalos hechos con cariño.',
    colores: {cielo:'#6a2413',cielo2:'#cf6a34',nieve:'#fff5ea',sombra:'#f0d2b8',a:'#ffd98a',b:'#ff9a7a',c:'#8fe8dc'},
    arbol:'#259c92', esferas:['#ff8160','#ffd06b','#fff4e6'], luces:['#ffe09a','#ffffff','#ffad8f','#a8fff2'], cajas:[['#e8563f','#ffe6b8'],['#fff0dc','#259c92'],['#f0b23e','#7a2a16'],['#1f7f86','#ffd98a']],
    regalos: [
      {foto:'fotos/karen/1.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Mi cumpleaños, 2010', firma:'Benjamín', carta:'Querida Nina:\n\nGracias por ser siempre una segunda mamá para mí, por apoyarme en todo y estar conmigo cada vez que te he necesitado.\n\nGracias por cuidarme, por tratarme como uno más y por dejarme ser tu consentido más grande.'},
      {foto:'fotos/karen/2.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'La Mayra, tú y yo, 2011', firma:'Benjamín', carta:'Gracias por acompañarme siempre y por darme esa alegría que me das. Por cuidarme como si fuera un hijo más y por tratarme de una forma tan especial, como a ninguno de mis primos.\n\nTe aprecio, te quiero demasiado y siempre te voy a amar con todo mi corazón.\n\nDe verdad te agradezco por apoyarme en todo y estar conmigo hasta el último momento, aunque todo sea complicado.'},
      {foto:'fotos/karen/3.jpg', cancion:{nombre:'', audio:'', url:''}, pie:'Tú y la Mayra chiquitita', firma:'Dark0Glow0', carta:'Ahora te hablo como developer. Gracias por acompañarme desde el inicio de mi carrera, aunque no era conocida y sin entenderla del todo.\n\nTodos los días lo doy todo para que ustedes se sientan orgullosos, y para que sepan que en la familia hay alguien que lo dio todo por lo que amaba.\n\nTuve a muchas personas apoyándome, y tú fuiste una de las más cercanas.'},
      {foto:'fotos/karen/4.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Todos haciendo caras', firma:'Benjamín Bravo /dev', carta:'Gracias por todo, Nina. Gracias por estar siempre a mi lado, por cuidarme, por quererme, por consentirme y por apoyarme hasta el final.\n\nNunca me van a bastar las palabras para agradecerte todo lo que has hecho por mí, desde que era bebé hasta ahora, que soy un adulto joven.\n\nFeliz Navidad, Nina. Te amo.'}
    ]
  },
  nieve: {
    titulo: 'Feliz Navidad, tía Romina',
    mensaje: 'Este árbol es suyo. Abajo le dejé cuatro regalos llenos de recuerdos.',
    colores: {cielo:'#1a2358',cielo2:'#5468b4',nieve:'#f4f6ff',sombra:'#cdd5ee',a:'#ffd98a',b:'#ff8f8f',c:'#b9e6ff'},
    arbol:'#d2404c', esferas:['#ffd06b','#fff6ea','#5b7fd6'], luces:['#ffe09a','#ffffff','#a9d8ff','#ffc0a8'], cajas:[['#3f5cb8','#ffe6b0'],['#fff3e0','#c8323f'],['#e9b044','#1a2358'],['#6ea9d8','#fff6ea']],
    regalos: [
      {foto:'fotos/romina/1.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Un día de piscina', firma:'Benjamín', carta:'Querida tía Romina:\n\nLe agradezco por haberme apoyado siempre, desde mis inicios, y por estar a mi lado en todo.\n\nHa sido un gran apoyo y una gran persona, que me ha ayudado muchísimo a ser el adulto que soy hoy.'},
      {foto:'fotos/romina/2.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'De paseo', firma:'Benjamín', carta:'Gracias por todos los momentos que hemos compartido juntos.\n\nGracias por haber estado siempre para mí, en todas las etapas que he pasado en mi vida y en todas las que siguen.'},
      {foto:'fotos/romina/3.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Con torta y todo, 2012', firma:'Dark0Glow0', carta:'Como developer, le agradezco por acompañarme siempre en mi carrera y apoyarme en todo lo que ha sido la universidad.\n\nYo sé que fui muy problemático en el colegio y que no tenía buenas notas. Pero siento que usted ha visto mi esfuerzo y todo lo que le dedico a esto, porque me encanta.\n\nTambién lo hago para que mi hermana y las chiquillas vean que uno puede estudiar lo que ama y surgir con eso, aunque parezca que no hay campo laboral.'},
      {foto:'fotos/romina/4.jpg', ancha:true, cancion:{nombre:'', audio:'', url:''}, pie:'Todos juntos', firma:'Benjamín Bravo /dev', carta:'Y por último, tía, agradecerle por todo. Gracias por dejarme estar siempre con la Isi, por más que a veces me moleste y sea bien hincha pelotas.\n\nGracias por la familia que ha construido, con los primos, los tíos y todos, y por lo servicial que siempre ha sido.\n\nFeliz Navidad, tía. La amo.'}
    ]
  }
};

/* Firma de cada carta, en orden. Para una carta en particular, agrega firma:'...' en su regalo */
const FIRMAS = ['Benjamín', 'Dark0Glow0', 'Benjamín Bravo /dev', 'Benjamín Bravo /dev'];

const $ = id => document.getElementById(id);
const limpia = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
let persona = null, giro = 0;

/* ---------- Candado: se abre a las 00:00 del 25, hora de Chile ----------
   Para probar antes: escribe "prueba" y la palabra, por ejemplo: prueba estrella */
const ABRE = new Date('2026-12-25T00:00:00-03:00').getTime();
const cerrado = () => Date.now() < ABRE;
function reloj() {
  const falta = Math.max(0, Math.ceil((ABRE-Date.now())/1000)), d = Math.floor(falta/86400), dos = n => String(n).padStart(2,'0');
  $('reloj').hidden = !falta;
  $('intro').textContent = falta ? 'Se abre a las 00:00 del 25 de diciembre. Falta:' : 'Escribe tu palabra secreta y mira qué hay adentro.';
  $('reloj').textContent = (d ? d+(d===1?' día ':' días ') : '')+[Math.floor(falta%86400/3600), Math.floor(falta%3600/60), falta%60].map(dos).join(':');
  if (falta) setTimeout(reloj, 1000-Date.now()%1000+5); else $('error').textContent = '';
}
reloj();

/* ---------- Entrada ---------- */
$('form').addEventListener('submit', e => {
  e.preventDefault();
  let clave = limpia($('clave').value);
  const prueba = clave.startsWith('prueba '); if (prueba) clave = clave.slice(7).trim();
  if (cerrado() && !prueba) {
    $('error').textContent = 'Todavía no. Vuelve a las 00:00 del 25.';
    $('form').classList.remove('mal'); void $('form').offsetWidth; $('form').classList.add('mal');
    return;
  }
  if (!Object.hasOwn(personas, clave)) {
    $('error').textContent = clave ? 'Esa no es. Prueba otra vez.' : 'Escribe tu palabra secreta.';
    $('form').classList.remove('mal'); void $('form').offsetWidth; $('form').classList.add('mal');
    return;
  }
  persona = personas[clave];
  for (const [k,v] of Object.entries(persona.colores)) document.documentElement.style.setProperty('--'+k, v);
  $('titulo').textContent = persona.titulo;
  $('mensaje').textContent = persona.mensaje;
  $('error').textContent = '';
  $('clave').value = '';
  dibujaRegalos();
  persona.regalos.forEach(r => { if (r.foto) new Image().src = r.foto; });
  $('pagina').hidden = false; $('clave').blur();
  suena(FONDO);
  let con3d = true;
  try { arma(); ren.render(esc,cam); } catch (err) { con3d = false; console.warn('Sin 3D', err); $('regalos').classList.add('ver'); }
  if (quieto || !con3d) { $('entrada').hidden = true; termina(); return; }
  $('pagina').classList.add('intro');
  rompePapel();
});
$('titulo').style.outline = 'none';
function termina() { $('pagina').classList.remove('intro'); $('titulo').focus({preventScroll:true}); }
/* El papel se saca en tres tirones diagonales. Se trabaja en ejes girados:
   u avanza a lo largo del tirón y v lo cruza. Lo ya despegado se dobla sobre sí mismo y muestra el reverso. */
const papelIma = new Image(); papelIma.src = getComputedStyle(document.querySelector('.papel')).backgroundImage.match(/url\("(.+?)"\)/)[1].replace(/\\"/g,'"');
function rompePapel() {
  const lz = $('rasgon'), W = innerWidth, H = innerHeight, D = Math.min(devicePixelRatio||1, 2), x = lz.getContext('2d');
  lz.width = W*D; lz.height = H*D;
  const hoja = document.createElement('canvas'); hoja.width = W*D; hoja.height = H*D; const h = hoja.getContext('2d'); h.scale(D,D);
  h.fillStyle = '#b8202f'; h.fillRect(0,0,W,H);
  for (let i=(W-132)/2-132*Math.ceil(W/264); i<W; i+=132) for (let j=0; j<H; j+=132) if (papelIma.complete && papelIma.naturalWidth) h.drawImage(papelIma,i,j,132,132);
  const A = 105*Math.PI/180, lg = (Math.abs(W*Math.sin(A))+Math.abs(H*Math.cos(A)))/2, gx = Math.sin(A)*lg, gy = -Math.cos(A)*lg, br = h.createLinearGradient(W/2-gx,H/2-gy,W/2+gx,H/2+gy);
  [[0,'rgba(255,255,255,.13)'],[.32,'rgba(255,255,255,0)'],[.33,'rgba(0,0,0,0)'],[.6,'rgba(0,0,0,.16)'],[.82,'rgba(0,0,0,0)']].forEach(c => br.addColorStop(...c)); h.fillStyle = br; h.fillRect(0,0,W,H);

  const dx = -.62, dy = .785, U = (.62*W+.785*H)/2+30, V = (.785*W+.62*H)/2+60, ancho = Math.min(300, Math.max(150, W*.42))/2, paso = 13;
  const roto = base => { const r = Array.from({length:Math.ceil(2*U/paso)+3}, (_,i) => base+Math.sin(i*.31+base)*9+Math.sin(i*.11)*13+(Math.random()-.5)*11); return u => { const k = Math.max(0,Math.min(r.length-2,(u+U)/paso)), i = Math.floor(k); return r[i]+(r[i+1]-r[i])*(k-i); }; };
  const b1 = roto(-ancho), b2 = roto(ancho), fin = v => () => v;
  const ejes = sentido => x.setTransform(D*dx*sentido, D*dy*sentido, D*dy, -D*dx, D*W/2, D*H/2);
  const traza = (lo, hi, a, b, eje=u=>u) => { x.beginPath(); for (let u=a; u<b+paso; u+=paso) { const q = Math.min(u,b); x[u===a?'moveTo':'lineTo'](eje(q),lo(q)); } for (let u=b; u>a-paso; u-=paso) { const q = Math.max(u,a); x.lineTo(eje(q),hi(q)); } x.closePath(); };
  // t0, duración, bordes, sentido y cuánto borde blanco se ve
  const tiras = [
    {t0:1.5, d:.8, lo:b2, hi:fin(V), s:1, in:[6,0]},
    {t0:1.75, d:.8, lo:fin(-V), hi:b1, s:-1, in:[0,6]},
    {t0:.42, d:.85, lo:b1, hi:b2, s:1, in:[-9,-9]}];
  const cuadroPapel = t => {
    x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,lz.width,lz.height);
    const vivas = tiras.map(q => { const p = tope((t-q.t0)/q.d), e = p*p*(1.6-.6*p), lo = u => q.lo(u*q.s), hi = u => q.hi(u*q.s); return {...q, lo, hi, p, F:-U+2*U*e}; });
    for (const q of vivas) if (q.p < 1) {
      ejes(q.s);
      if (q.in[0] >= 0) { traza(q.lo,q.hi,q.F,U); x.fillStyle = '#fff3e4'; x.fill(); }
      x.save(); traza(u => q.lo(u)+q.in[0]+(q.in[0]>0?Math.sin(u*.21)*2.5:0), u => q.hi(u)-q.in[1]+(q.in[1]>0?Math.sin(u*.23)*2.5:0), q.F, U); x.clip();
      x.setTransform(1,0,0,1,0,0); x.drawImage(hoja,0,0); x.restore();
    }
    for (const q of vivas) if (q.p > 0 && q.p < 1) {
      const L = Math.min(q.F+U, 250); if (L < 4) continue;
      ejes(q.s); x.save(); traza(q.lo,q.hi,q.F-L,q.F,u => q.F+(q.F-u)*.72);
      const g = x.createLinearGradient(q.F,0,q.F+L*.72,0); [[0,'#c9b39b'],[.12,'#f3e3cd'],[.35,'#fffaf0'],[.7,'#f1dfc8'],[1,'#d8c1a6']].forEach(c => g.addColorStop(...c));
      x.shadowColor = 'rgba(40,0,6,.5)'; x.shadowBlur = 26*D; x.shadowOffsetY = 10*D; x.fillStyle = g; x.fill(); x.restore();
    }
  };
  $('trozos').innerHTML = Array.from({length:20}, (_,i) => { const k = i/19; return `<b class="trozo" style="left:${50+(.5-k)*90+(Math.random()-.5)*24}%;top:${k*100}%;animation-delay:${.5+k*.75}s;--x:${(Math.random()-.5)*300}px;--y:${80+Math.random()*260}px;--r:${(Math.random()-.5)*900}deg;clip-path:polygon(0 20%,60% 0,100% 45%,70% 100%,15% 80%)"></b>`; }).join('');
  cuadroPapel(0); $('entrada').classList.add('rasga');
  ruidoPapel(.42,.85); ruidoPapel(1.5,1);
  cancelAnimationFrame(rompePapel.f); let t0 = null;
  const anda = ms => { t0 ??= ms; const t = (ms-t0)/1000; if (t > 2.6) { $('entrada').hidden = true; return; } cuadroPapel(t); rompePapel.f = requestAnimationFrame(anda); };
  rompePapel.cuadro = cuadroPapel; rompePapel.f = requestAnimationFrame(anda);
}

$('salir').addEventListener('click', () => { calla(); cancelAnimationFrame(rompePapel.f); $('trozos').innerHTML = ''; $('pagina').hidden = true; $('entrada').classList.remove('rasga'); $('rasgon').width = 0; $('entrada').hidden = false; $('clave').focus(); });

/* ---------- Música ----------
   Villancicos tradicionales tocados como cajita musical: [nota midi, tiempos] */
const FONDO = {audio:'musica/fondo.mp3', bpm:92, n:[[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1],[67,1],[64,1],[67,1.5],[65,.5],[62,1],[60,6]]};
// Una canción por foto (la 1.ª foto usa la 1.ª, y así). Si el mp3 no carga, suena la cajita con esas notas
const CAJITAS = [
  {nombre:'Jingle Bells · Frank Sinatra', cajita:'Jingle Bells', audio:'musica/1.mp3', bpm:150, n:[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[67,1],[67,1],[65,1],[62,1],[60,4]]},
  {nombre:'Santa Claus Is Coming to Town · Michael Bublé', cajita:'We Wish You a Merry Christmas', audio:'musica/2.mp3', bpm:138, n:[[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,3]]},
  {nombre:'Here Comes Santa Claus · Elvis Presley', cajita:'Deck the Halls', audio:'musica/3.mp3', bpm:132, n:[[79,1.5],[77,.5],[76,1],[74,1],[72,1],[74,1],[76,1],[72,1],[74,.5],[76,.5],[77,.5],[74,.5],[76,1.5],[74,.5],[72,1],[71,1],[72,2]]},
  {nombre:'Let It Snow! · Frank Sinatra', cajita:'Joy to the World', audio:'musica/4.mp3', bpm:138, n:[[72,2],[71,1.5],[69,.5],[67,3],[65,1],[64,2],[62,2],[60,3],[67,1],[69,3],[69,1],[71,3],[71,1],[72,4]]}];
let cerrada = false; // true mientras falte leer la carta
let ac, salida, timer, pista = null, mudo = false;
/* Dos reproductores: uno para el fondo y otro para la canción de la foto. Al cambiar,
   uno baja mientras el otro sube, así nunca se corta de golpe. */
const CRUCE = 1.6, VOL = .85, BAJO = .17; // segundos de cruce, volumen normal y volumen mientras se lee la carta
const canal = tope => { const a = new Audio(); a.loop = true; a.preload = 'auto'; return {a, tope, v:0, meta:0, perilla:null}; };
const cFondo = canal(.6), cFoto = canal(VOL);
let paso = null, leyendo = false, alFallar = null; // alFallar: corrige el nombre si suena la cajita
function conecta() {
  ac ??= new (window.AudioContext||window.webkitAudioContext)(); ac.resume();
  if (!location.protocol.startsWith('http')) return; // abierta con doble clic, el navegador no deja conectar los mp3
  for (const c of [cFondo,cFoto]) if (!c.perilla) { c.perilla = ac.createGain(); c.perilla.gain.value = 0; ac.createMediaElementSource(c.a).connect(c.perilla).connect(ac.destination); }
}
// mueve de a poco el volumen de los dos hacia su meta; el que llega a cero se pausa
function mueve() {
  clearInterval(paso); let antes = performance.now();
  paso = setInterval(() => {
    const ya = performance.now(), salto = Math.min(.3,(ya-antes)/1000)/CRUCE*VOL; antes = ya;
    let quietos = true;
    for (const c of [cFondo,cFoto]) {
      const d = c.meta-c.v;
      c.v = Math.abs(d) <= salto ? c.meta : c.v+Math.sign(d)*salto;
      if (c.perilla) c.perilla.gain.value = c.v; else c.a.volume = c.v;
      if (c.v !== c.meta) quietos = false;
      if (c.v === 0 && c.meta === 0 && !c.a.paused) c.a.pause();
    }
    if (quietos) clearInterval(paso);
  }, 40);
}
function nota(midi, t) {
  const f = 440*2**((midi+12-69)/12);
  for (const [m,v,d] of [[1,.16,1.7],[3.01,.035,.6],[.5,.05,1.4]]) {
    const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f*m;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.006); g.gain.exponentialRampToValueAtTime(.0004,t+d);
    o.connect(g).connect(salida); o.start(t); o.stop(t+d+.05);
  }
}
function calla(yaMismo) {
  clearInterval(timer); cFondo.meta = cFoto.meta = 0;
  if (yaMismo) { cFondo.v = cFoto.v = 0; cFondo.a.pause(); cFoto.a.pause(); }
  mueve();
  if (salida) { salida.gain.setTargetAtTime(0,ac.currentTime,.35); salida = null; }
}
function suena(p) {
  calla(); pista = p; if (mudo || !p) return;
  if (p.audio && !p.falla) {
    try { conecta(); } catch (err) { console.warn('Sin perillas', err); }
    const c = p === FONDO ? cFondo : cFoto;
    if (c.a.getAttribute('src') !== p.audio) { c.a.src = p.audio; c.v = 0; }
    c.a.onerror = () => { p.falla = true; if (pista === p && p.n) suena(p); alFallar?.(); };
    c.a.play().catch(() => {});
    c.meta = leyendo ? BAJO : c.tope; mueve(); return;
  }
  try {
    conecta();
    salida = ac.createGain(); salida.gain.value = leyendo ? .16 : .8; salida.connect(ac.destination);
    const eco = ac.createDelay(), vuelta = ac.createGain(); eco.delayTime.value = .27; vuelta.gain.value = .26; salida.connect(eco).connect(vuelta).connect(ac.destination);
    let i = 0, t = ac.currentTime+.15;
    const llena = () => { if (t < ac.currentTime) t = ac.currentTime+.1; while (t < ac.currentTime+1.2) { const [m,d] = p.n[i]; nota(m,t); t += d*60/p.bpm; if (++i === p.n.length) { i = 0; t += 1.5; } } };
    llena(); timer = setInterval(llena, 300);
  } catch (err) { console.warn('Sin audio', err); }
}
function ruidoPapel(t0, dura) {
  if (mudo || !ac) return;
  const n = Math.round(ac.sampleRate*dura), buf = ac.createBuffer(1,n,ac.sampleRate), d = buf.getChannelData(0); let g = 0;
  for (let i=0;i<n;i++) { if (i%260===0) g = Math.random()**2; d[i] = (Math.random()*2-1)*g*Math.sin(Math.PI*i/n); }
  const src = ac.createBufferSource(), fil = ac.createBiquadFilter(), v = ac.createGain();
  src.buffer = buf; fil.type = 'highpass'; fil.frequency.value = 1300; v.gain.value = .5;
  src.connect(fil).connect(v).connect(ac.destination); src.start(ac.currentTime+t0);
}
function silencio(v) { mudo = v; $('sonido').textContent = v ? 'Activar música' : 'Silenciar'; v ? calla() : suena(pista); }
$('sonido').addEventListener('click', () => { silencio(!mudo); sinVoz = mudo; });
document.addEventListener('visibilitychange', () => { if (document.hidden) calla(true); else if (!$('pagina').hidden) suena(pista); });
$('caja').addEventListener('cancel', e => { if (cerrada) e.preventDefault(); });
$('caja').addEventListener('close', () => { clearTimeout(escribiendo); escribiendo = null; cerrada = false; baja(false); if (pista !== FONDO) suena(FONDO); });

/* ---------- Voz de la carta ----------
   Un balbuceo por letra: cada vocal tiene su boca (dos filtros) y las consonantes un golpecito de aire */
const VOZ = {tono:255, letra:58, coma:230, punto:460, linea:330};
const BOCA = {a:[820,1350], e:[500,2000], i:[330,2500], o:[520,950], u:[360,800]};
let boca = BOCA.a, aire = null, sinVoz = false;
function habla(letra, sube) {
  const c = limpia(letra); if (sinVoz || !ac || !/[a-z0-9]/.test(c)) return;
  const t = ac.currentTime+.01, vocal = BOCA[c]; if (vocal) boca = vocal;
  const d = .085, v = ac.createGain(), o = ac.createOscillator(), f = VOZ.tono*(sube?1.22:1)*(.93+(c.charCodeAt(0)*7%11)/11*.16)*(1+(Math.random()-.5)*.05);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(f*1.05,t); o.frequency.linearRampToValueAtTime(f*(sube?1.1:.95),t+d);
  v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(vocal?.75:.45,t+.012); v.gain.setValueAtTime(vocal?.75:.45,t+d*.55); v.gain.linearRampToValueAtTime(0,t+d);
  boca.forEach((hz,i) => { const b = ac.createBiquadFilter(), g = ac.createGain(); b.type = 'bandpass'; b.frequency.value = hz*1.12; b.Q.value = i?7:4.5; g.gain.value = i?.75:1; o.connect(b).connect(g).connect(v); });
  v.connect(ac.destination); o.start(t); o.stop(t+d+.02);
  if (/[sztkcpfjxqh]/.test(c)) {
    if (!aire) { aire = ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate); const q = aire.getChannelData(0); for (let i=0;i<q.length;i++) q[i] = (Math.random()*2-1)*(1-i/q.length); }
    const r = ac.createBufferSource(), h = ac.createBiquadFilter(), g = ac.createGain(); r.buffer = aire; h.type = 'highpass'; h.frequency.value = 3200; g.gain.value = .07; r.connect(h).connect(g).connect(ac.destination); r.start(t);
  }
}
const baja = si => {
  leyendo = si; if (salida) salida.gain.setTargetAtTime(si?.16:.8, ac.currentTime, .25);
  for (const c of [cFondo,cFoto]) if (c.meta > 0) c.meta = si ? BAJO : c.tope;
  mueve();
};
/* Escribe el texto letra por letra; lo que falta ocupa su lugar pero no se ve, así nada salta */
let escribiendo = null;
function escribe(donde, texto, listo) {
  const visto = document.createElement('span'), falta = document.createElement('span'), marca = document.createElement('i');
  falta.className = 'falta'; marca.className = 'marca'; donde.replaceChildren(visto, marca, falta);
  const letras = Array.from(texto); let n = 0; falta.textContent = texto; baja(true);
  const paso = () => {
    if (document.hidden) { escribiendo = setTimeout(paso, 400); return; }
    if (n === letras.length) { escribiendo = null; donde.textContent = texto; baja(false); listo(); return; }
    const l = letras[n++]; visto.textContent = letras.slice(0,n).join(''); falta.textContent = letras.slice(n).join('');
    const pregunta = /^[^.!\n]{0,14}\?/.test(letras.slice(n,n+16).join('')); habla(l, pregunta);
    const bajo = marca.offsetTop+44-donde.clientHeight; if (bajo > donde.scrollTop) donde.scrollTop = bajo;
    const sigue = letras[n]; let espera = VOZ.letra;
    if (/[,;:]/.test(l)) espera = VOZ.coma;
    if (/[.!?…]/.test(l) && !/[.!?…]/.test(sigue||'')) espera = VOZ.punto;
    if (l === '\n') espera = VOZ.linea;
    escribiendo = setTimeout(paso, espera);
  };
  clearTimeout(escribiendo); escribiendo = setTimeout(paso, 850);
}

/* ---------- Árbol 3D ---------- */
const T = window.THREE, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = 18, PISOS = [[.35,1.75,1.72,.62],[1.12,2.4,1.42,.46],[1.85,3.0,1.12,.32],[2.55,3.56,.82,.18],[3.18,4.15,.53,.03]]; // yBase, yPunta, radioBase, radioPunta
let ren, esc, cam, mundo, arbol, cajas3d = [], brillos = [], copos, vel = 0, anterior = 0;
const color = h => new T.Color(h).convertSRGBToLinear();
const mat = (h, r=.6, m=0, extra={}) => new T.MeshStandardMaterial({color:color(h), roughness:r, metalness:m, envMapIntensity:m>.2?.9:.3, ...extra});
const malla = (g, m, x=0, y=0, z=0) => { const o = new T.Mesh(g, m); o.position.set(x,y,z); o.castShadow = o.receiveShadow = true; return o; };

function inicia() {
  ren = new T.WebGLRenderer({canvas:$('lienzo'), antialias:true, alpha:true});
  ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  ren.outputEncoding = T.sRGBEncoding;
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
  esc = new T.Scene(); cam = new T.PerspectiveCamera(28, 1, .5, 260);
  // un cuarto con ventanas de luz, solo para los reflejos de las esferas
  const cuarto = new T.Scene();
  cuarto.add(new T.Mesh(new T.BoxGeometry(20,20,20), new T.MeshBasicMaterial({color:0x55494c, side:T.BackSide})));
  for (const [x,y,z,w,h] of [[-6,6,8,5,6],[7,3,7,2,7],[0,9,0,9,9]]) {
    const v = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({color:new T.Color(5,4.6,4), side:T.DoubleSide}));
    v.position.set(x,y,z); v.lookAt(0,0,0); cuarto.add(v);
  }
  const pm = new T.PMREMGenerator(ren); esc.environment = pm.fromScene(cuarto, .03).texture;
  const sol = new T.DirectionalLight(0xfff0dc, .95); sol.position.set(-4.5,8,6.5); sol.castShadow = true;
  sol.shadow.mapSize.set(1024,1024); sol.shadow.bias = -.0015; sol.shadow.normalBias = .03; sol.shadow.radius = 4;
  Object.assign(sol.shadow.camera, {left:-4,right:4,top:5,bottom:-4,near:1,far:22});
  esc.add(sol, new T.HemisphereLight(0xffffff, 0x806068, .22));
  const p = new Float32Array(170*3); for (let i=0;i<170;i++) { p[i*3]=(Math.random()-.5)*12; p[i*3+1]=Math.random()*9-1; p[i*3+2]=(Math.random()-.5)*8; }
  copos = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(p,3)), new T.PointsMaterial({map:punto(), size:.24, transparent:true, opacity:.85, depthWrite:false}));
  esc.add(copos);
  new ResizeObserver(encuadra).observe($('lienzo'));
  ren.setAnimationLoop(cuadro);
}
function punto() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'#fff'); g.addColorStop(.3,'rgba(255,255,255,.55)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0,0,64,64);
  return new T.CanvasTexture(c);
}
function encuadra() {
  const w = $('lienzo').clientWidth, h = $('lienzo').clientHeight; if (!w || !h) return;
  ren.setSize(w, h, false); cam.aspect = w/h; if (globo) fotoFondo();
  camara();
}

/* La cámara va de la bola de nieve (k=0) al árbol (k=1) */
const mezcla = (a,b,k) => a+(b-a)*k, suave = k => k<.5 ? 4*k**3 : 1-((2-2*k)**3)/2, tope = x => Math.min(1,Math.max(0,x));
let avance = 1, inicio = null, giroPrevio = 0;
let paneo = 0, retrato = false; // paneo: hacia dónde mira en la pieza (árbol grande, pájaros, bola)
function camara() {
  const k = avance, fov = mezcla(28,54,k), lejos = (retrato ? Math.max(24, 21/cam.aspect) : cam.aspect > 1.3 ? Math.max(35, 68/cam.aspect) : Math.max(33, 25/cam.aspect))/2/Math.tan(Math.PI*14/180), cerca = Math.min(10.9, Math.max(10.9, 5/cam.aspect)/2/Math.tan(Math.PI*27/180));
  const d = lejos**(1-k)*cerca**k; cam.fov = fov;
  const x = retrato ? 0 : paneo*(cam.aspect > 1.3 ? .12 : 1); // en pantallas anchas ya cabe todo: casi no se pasea
  cam.position.set(x, mezcla(2.6+lejos*.075, 2.7, Math.pow(k,.6)), d*.98); cam.lookAt(x, mezcla(3.2,2.05,Math.min(1,k*1.6)), 0); cam.updateProjectionMatrix();
}

/* La bola de nieve: vidrio, base y nieve que gira adentro.
   Al entrar, la bola crece hasta que la cámara queda dentro del vidrio */
const RB = 3.5, CY = 2, BORDE = Math.sqrt(RB*RB-CY*CY);
const CRECE = 1.74, ATRAS = 2;
const perfil = r => r <= BORDE ? suelo(r,0) : suelo(BORDE,0)-.12*(1-Math.exp(-(r-BORDE)*1.7));
let cuarto, fondo, adentro, globo, vidrio, solidos, manto, remolino, sombra;
function haceManto(m) {
  const A = 28, L = 80, idx = [], g = new T.BufferGeometry(), n = (A+1)*(L+1);
  for (let i=0;i<A;i++) for (let j=0;j<L;j++) { const a=i*(L+1)+j, b=a+L+1; idx.push(a,a+1,b,b,a+1,b+1); }
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(n*3),3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n*3),3)); g.setIndex(idx);
  const o = malla(g,m); o.castShadow = false; o.frustumCulled = false;
  o.userData.crece = (R, k) => {
    const alto = r => perfil(r)+.55*k*Math.pow(tope((r/R-.72)/.28),2);
    const p = g.attributes.position, q = g.attributes.normal; let c = 0;
    for (let i=0;i<=A;i++) for (let j=0;j<=L;j++) { const falda = i===A, r = i===A-1 ? R*.996 : R*i/A, t = j/L*Math.PI*2, y = falda ? perfil(R)-.06 : alto(r), m = (alto(r+.01)-alto(Math.max(0,r-.01)))/.02, w = Math.hypot(1,m), z0 = R > BORDE+.01 ? ATRAS*k*tope((r-BORDE)/(R-BORDE)) : 0; p.setXYZ(c,Math.cos(t)*r,y,Math.sin(t)*r+z0); q.setXYZ(c++,-m*Math.cos(t)/w,1/w,-m*Math.sin(t)/w); }
    p.needsUpdate = q.needsUpdate = true;
  };
  return o;
}
function haceGlobo() {
  globo = new T.Group();
  vidrio = new T.Mesh(new T.SphereGeometry(RB,64,48), new T.ShaderMaterial({transparent:true, depthWrite:false, uniforms:{o:{value:1}},
    vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec3 n,v;uniform float o;void main(){vec3 N=normalize(n);float f=pow(1.-max(dot(N,normalize(v)),0.),2.4);float a=f*.75+.05;vec2 q=N.xy-vec2(-.56,.5);q=mat2(.75,.66,-.66,.75)*q;a+=.62*(1.-smoothstep(.55,1.,length(q/vec2(.09,.24))));vec2 w=N.xy-vec2(.62,-.42);a+=.22*(1.-smoothstep(.4,1.,length(w/vec2(.1,.16))));gl_FragColor=vec4(1.,.98,.96,min(a,.9)*o);}'}));
  vidrio.position.y = CY; vidrio.renderOrder = 5;
  // la misma bola, vista por dentro: escarcha abajo, ventanas y luces reflejadas en la curva
  adentro = new T.Mesh(new T.SphereGeometry(RB-.01,96,64), new T.ShaderMaterial({transparent:true, depthWrite:false, side:T.BackSide,
    uniforms:{o:{value:0}, g:{value:0}, l:{value:persona.luces.map(h => new T.Color(h))}},
    vertexShader:'varying vec3 d,n,v;void main(){d=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader:`varying vec3 d,n,v; uniform float o,g; uniform vec3 l[4];
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      float caja(vec2 p,vec2 c,vec2 t,float s){vec2 q=smoothstep(t+s,t-s,abs(p-c));return q.x*q.y;}
      float ventana(vec2 p,vec2 c,vec2 t){vec2 m=t*.46,e=t*.54;return caja(p,c+e*vec2(-1,1),m,.006)+caja(p,c+e,m,.006)+caja(p,c-e,m,.006)*.7+caja(p,c+e*vec2(1,-1),m,.006)*.7;}
      void main(){
        vec3 D=normalize(d); vec2 p=vec2(atan(D.x,-D.z),asin(clamp(D.y,-1.,1.)));
        float pared=1.-abs(dot(normalize(n),normalize(v))), piso=p.y+.607;
        vec3 col=vec3(1.,.985,.96); float a=.05+.5*pow(pared,2.2);
        // escarcha donde el vidrio toca la nieve
        float e=r(p*vec2(16,20))*.6+r(p*vec2(43,50))*.3+r(p*vec2(110,120))*.1; a+=.75*smoothstep(.0,.55,e*exp(-max(piso,0.)/.13)+.12*exp(-piso/.1));
        // arcos de luz que marcan la curva
        a+=.1*exp(-pow((p.y-.33)/.016,2.))+.05*exp(-pow((p.y-.43)/.03,2.));
        // ventanas reflejadas
        a+=.2*ventana(p,vec2(-.31,.07),vec2(.066,.1))+.11*ventana(p,vec2(.35,-.12),vec2(.04,.065))+.2*ventana(p,vec2(-1.05,.05),vec2(.13,.17))+.14*ventana(p,vec2(1.1,0.),vec2(.1,.14));
        // las luces del árbol, reflejadas y estiradas
        vec3 brillo=vec3(0.); float suma=0.;
        for(int i=0;i<22;i++){float f=float(i),y=h(vec2(f,3.)),x=(h(vec2(f,7.))*2.-1.)*(1.-y*.75);
          float lado=mod(f,2.)*2.-1.; vec2 c=vec2(lado*(.36+.2*floor(f/8.))+x*.14+.05*sin(g+f*1.9),-.42+y*.55);
          vec2 q=(p-c)/vec2(.017,.011); float b=exp(-dot(q,q)*.55); brillo+=l[int(mod(f,4.))]*b; suma+=b;}
        suma=min(suma,1.); col=mix(col,brillo/max(suma,.001),suma*.9); a+=.5*suma;
        gl_FragColor=vec4(col,min(a,.92)*o);
      }`}));
  adentro.position.y = CY; adentro.renderOrder = -2;
  const cuenco = mat(persona.colores.nieve,.95), madera = mat('#6b3320',.42,0), oro = mat('#e0aa45',.28,.75);
  const giro3 = (pts, m) => malla(new T.LatheGeometry(pts.map(([x,y]) => new T.Vector2(x,y)), 72), m);
  const fondo = malla(new T.SphereGeometry(RB-.03,64,24,0,Math.PI*2,Math.PI-Math.acos(CY/RB),Math.acos(CY/RB)), cuenco, 0,CY,0);
  const c = document.createElement('canvas'); c.width = 768; c.height = 192; const x = c.getContext('2d');
  x.fillStyle = '#f0c566'; x.beginPath(); x.moveTo(40,0); x.lineTo(728,0); x.lineTo(768,96); x.lineTo(728,192); x.lineTo(40,192); x.lineTo(0,96); x.fill();
  const para = persona.placa || persona.titulo.split(', ')[1] || ''; x.fillStyle = '#4a1d10'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 104px Fraunces, Georgia, serif'; x.fillText('Para '+para, 384, 102, 640);
  const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 4;
  const placa = new T.Mesh(new T.CylinderGeometry(2.76,2.94,.66,40,1,true,-.42,.84), new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5})); placa.position.y = -1.42;
  solidos = [fondo, giro3([[2.3,-.42],[2.52,-.5],[2.56,-.66],[2.5,-.8]],oro), giro3([[2.5,-.78],[2.66,-.95],[2.74,-1.2],[2.9,-1.75],[3.04,-1.9]],madera), giro3([[3.02,-1.88],[3.14,-1.96],[3.14,-2.14],[3.02,-2.2],[0,-2.2]],oro), placa];
  solidos.forEach(o => { o.castShadow = false; o.material.transparent = true; o.material.side = T.DoubleSide; });
  sombra = new T.Mesh(new T.PlaneGeometry(11,11), new T.MeshBasicMaterial({map:punto(),color:0x000000,transparent:true,opacity:.6,depthWrite:false})); sombra.rotation.x = -Math.PI/2; sombra.position.y = -2.17; sombra.renderOrder = -1;
  const n = 800, p = new Float32Array(n*3), datos = Array.from({length:n}, () => ({a:Math.random()*6.28, u:Math.sqrt(Math.random())*.96, y:Math.random()*5.2, v:.5+Math.random()*.6}));
  remolino = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(p,3)), new T.PointsMaterial({map:punto(),size:.34,transparent:true,depthWrite:false})); remolino.userData.datos = datos; remolino.frustumCulled = false; remolino.renderOrder = 4;
  cuarto = haceCuarto();
  globo.add(cuarto, vidrio, adentro, ...solidos, sombra, remolino);
  return globo;
}
/* ---------- La pieza: el mueble, la tele y la decoración de la casa ---------- */
const plano = (h, extra={}) => new T.MeshLambertMaterial({color:color(h), ...extra});
function lienzo(w, h, pinta) { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }
const azar = (() => { let n = 7; return () => (n = (n*16807)%2147483647)/2147483647; })();
function haceCuarto() {
  const g = new T.Group(), MESA = -2.21, PISO = -14, PARED = -10;
  const pon = (geo, m, x=0, y=0, z=0, padre=g) => { const o = new T.Mesh(geo, m); o.position.set(x,y,z); padre.add(o); return o; };
  const caja = (w,h,d,m,x,y,z,padre) => pon(new T.BoxGeometry(w,h,d), m, x, y, z, padre);
  const brillo = punto(), luz = (c,x,y,z,t,o=.5) => { const e = new T.Sprite(new T.SpriteMaterial({map:brillo,color:color(c),transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending})); e.position.set(x,y,z); e.scale.set(t,t,1); g.add(e); return e; };
  // pared crema al anochecer, con un toque del color de cada persona
  const tinte = new T.Color(persona.colores.cielo2), mez = (h,k) => '#'+new T.Color(h).lerp(tinte,k).getHexString();
  pon(new T.PlaneGeometry(190,120), new T.MeshBasicMaterial({map:lienzo(512,354,(x,w,h) => { const r = x.createRadialGradient(w/2,h*.4,8,w/2,h*.47,w*.36); r.addColorStop(0,mez('#c9a578',.08)); r.addColorStop(.28,mez('#9b7d60',.16)); r.addColorStop(.6,mez('#66504a',.25)); r.addColorStop(1,mez('#33262a',.3)); x.fillStyle = r; x.fillRect(0,0,w,h); })}), 0, 9, PARED);
  // madera rústica, oscura y con vetas
  const veta = (base, oscuro, claro) => lienzo(1024,256,(x,w,h) => { x.fillStyle = base; x.fillRect(0,0,w,h);
    for (let i=0;i<420;i++) { x.globalAlpha = .05+azar()*.2; x.fillStyle = azar()<.62?oscuro:claro; x.fillRect(azar()*w-80, azar()*h, 60+azar()*330, 1+azar()*3.5); }
    for (let i=0;i<34;i++) { const a = azar()*w, b = azar()*h, r = 14+azar()*50, q = x.createRadialGradient(a,b,0,a,b,r); q.addColorStop(0,oscuro); q.addColorStop(1,'rgba(20,8,4,0)'); x.globalAlpha = .3; x.fillStyle = q; x.fillRect(a-r,b-r,2*r,2*r); } });
  const madera = new T.MeshLambertMaterial({map:veta('#6d4128','#1f0e08','#a8693c')}), negro = plano('#211c1d'), fierro = plano('#2c292c');
  const tabla = lienzo(1024,512,(x,w,h) => { for (let i=0;i<9;i++) { x.fillStyle = ['#6a3520','#74402a','#5f2e1c'][i%3]; x.fillRect(0,i*h/9,w,h/9); x.fillStyle = '#2b120a'; x.fillRect(0,i*h/9,w,2); for (let j=0;j<40;j++) { x.globalAlpha = .12; x.fillRect(azar()*w,i*h/9+azar()*h/9,80+azar()*200,1.5); x.globalAlpha = 1; } } });
  pon(new T.PlaneGeometry(190,70), new T.MeshLambertMaterial({map:tabla}), 0, PISO, 25).rotation.x = -Math.PI/2;
  caja(190,1.3,.4,plano('#8d7a68'),0,PISO+.65,PARED+.2);
  // el mueble: cubierta, dos cajones y patas negras
  caja(27,.55,14,madera,0,MESA-.275,-2); caja(26.2,3.3,13,plano('#38211a'),0,MESA-2.2,-2.1);
  for (const s of [-1,1]) {
    caja(12.8,2.75,.3,madera,s*6.5,MESA-2.2,4.56); caja(3.5,.34,.4,negro,s*6.5,MESA-1.85,4.92);
    for (const z of [4,-8]) caja(.6,MESA-3.86-PISO,.6,fierro,s*12.7,(MESA-3.86+PISO)/2,z);
    caja(.4,.4,11.3,fierro,s*12.7,PISO+2.6,-2);
  }
  caja(27,1.6,.3,madera,0,MESA+.81,-8.8); caja(24.7,.4,.4,fierro,0,PISO+2.6,-8);
  pon(new T.PlaneGeometry(34,16), new T.MeshBasicMaterial({map:brillo,color:0x000000,transparent:true,opacity:.75,depthWrite:false}), 0, PISO+.05, -2).rotation.x = -Math.PI/2;
  // pañito tejido bajo la bola
  const tejido = lienzo(512,512,(x,w) => { x.translate(w/2,w/2); x.strokeStyle = x.fillStyle = '#fff6e8'; x.beginPath(); x.arc(0,0,168,0,7); x.fill(); x.lineWidth = 9;
    for (const [n,r,t] of [[26,186,17],[30,212,17]]) for (let i=0;i<n;i++) { const a = i/n*6.2832; x.beginPath(); x.arc(Math.cos(a)*r,Math.sin(a)*r,t,0,7); x.stroke(); }
    for (let i=0;i<22;i++) { const a = i/22*6.2832; x.beginPath(); x.arc(Math.cos(a)*226,Math.sin(a)*226,24,0,7); x.stroke(); } });
  const pano = pon(new T.PlaneGeometry(10.4,10.4), new T.MeshLambertMaterial({map:tejido,transparent:true,alphaTest:.35}), 0, MESA+.025, 0); pano.rotation.x = -Math.PI/2; pano.scale.y = .8;
  // tele encendida con un campo dorado y ondas de música
  caja(22.4,12.7,.6,plano('#17141a'),0,22.6,PARED+.7);
  pon(new T.PlaneGeometry(21.5,11.8), new T.MeshBasicMaterial({map:lienzo(768,424,(x,w,h) => { const r = x.createLinearGradient(0,0,0,h); r.addColorStop(0,'#fff0bd'); r.addColorStop(.4,'#ffcf6b'); r.addColorStop(1,'#a85316'); x.fillStyle = r; x.fillRect(0,0,w,h);
    for (let i=0;i<1500;i++) { const b = h*.3+azar()**.7*h*.75, a = azar()*w; x.globalAlpha = .4; x.strokeStyle = ['#fff3c2','#e58a2b','#8a3f12','#ffd77e'][i%4]; x.lineWidth = 1+azar()*2.5; x.beginPath(); x.moveTo(a,b); x.quadraticCurveTo(a+4,b-22,a+(azar()-.3)*26,b-30-azar()*46); x.stroke(); }
    x.globalAlpha = .85; x.fillStyle = '#fffaf0'; for (let i=0;i<64;i++) { const t = 6+Math.abs(Math.sin(i*.6)*Math.cos(i*.23))*64; x.fillRect(w*.2+i*w*.6/64,h*.5-t/2,4,t); } })}), 0, 22.6, PARED+1.02);
  luz('#ffb65c',0,16,PARED+1.4,24,.42);
  // repisa blanca con velitas
  caja(9.6,.6,1.6,plano('#e9e0d4'),0,13,PARED+.9);
  [[-3.2,.95],[-2.1,.6],[2.7,.8]].forEach(([x,h]) => { pon(new T.CylinderGeometry(.36,.36,h*1.4,20), plano('#c8323f'), x, 13.3+h*.7, PARED+1); pon(new T.SphereGeometry(.13,10,8).scale(1,1.9,1), new T.MeshBasicMaterial({color:0xffe9a8}), x, 13.55+h*1.4, PARED+1); luz('#ffb347',x,13.6+h*1.4,PARED+1.3,2.6,.7); });
  // marcos sin fotos: solo dibujitos
  const cuadro3d = (w,h,x,z,giro,marco,dibujo) => { const q = new T.Group(); q.position.set(x,MESA+h/2+.02,z); q.rotation.set(-.12,giro,0); g.add(q); caja(w,h,.4,plano(marco),0,0,0,q); pon(new T.PlaneGeometry(w-.8,h-.8), plano('#f6efe4'), 0,0,.21,q); pon(new T.PlaneGeometry(w-2,h-2.2), new T.MeshLambertMaterial({map:lienzo(256,340,dibujo)}), 0,0,.23,q); };
  cuadro3d(5,6.6,-9.6,-5.2,.2,'#1d1a1c',(x,w,h) => { const r = x.createLinearGradient(0,0,0,h); r.addColorStop(0,'#24456b'); r.addColorStop(1,'#86a9bd'); x.fillStyle = r; x.fillRect(0,0,w,h); x.fillStyle = '#fff3cf'; x.beginPath(); x.arc(180,80,28,0,7); x.fill(); for (let i=0;i<26;i++) x.fillRect(azar()*w,azar()*h*.6,3,3); x.fillStyle = '#f4f7f8'; x.beginPath(); x.moveTo(0,250); x.quadraticCurveTo(110,190,w,262); x.lineTo(w,h); x.lineTo(0,h); x.fill(); x.fillStyle = '#1f5b47'; for (const [a,b,t] of [[70,232,1],[112,246,.7],[204,262,.85]]) for (let i=0;i<3;i++) { x.beginPath(); x.moveTo(a,b-86*t+i*22*t); x.lineTo(a+(16+i*8)*t,b-46*t+i*22*t); x.lineTo(a-(16+i*8)*t,b-46*t+i*22*t); x.fill(); } });
  cuadro3d(5,6.4,9.9,-5.2,-.2,'#5b504b',(x,w,h) => { x.fillStyle = '#b8323c'; x.fillRect(0,0,w,h); x.translate(w/2,h/2); x.strokeStyle = '#fff1df'; x.lineWidth = 9; x.lineCap = 'round'; for (let i=0;i<6;i++) { x.rotate(Math.PI/3); x.beginPath(); x.moveTo(0,0); x.lineTo(0,-96); x.moveTo(0,-56); x.lineTo(25,-80); x.moveTo(0,-56); x.lineTo(-25,-80); x.moveTo(0,-30); x.lineTo(17,-46); x.moveTo(0,-30); x.lineTo(-17,-46); x.stroke(); } });
  // florero con las flores tejidas
  const verde = plano('#3b8a4c'), vaso = pon(new T.LatheGeometry([[0,0],[.75,0],[1.05,.7],[1,1.7],[.55,2.8],[.5,3.4],[.72,3.8]].map(([x,y]) => new T.Vector2(x,y)),32), plano('#f3eadf',{side:T.DoubleSide}), 5.4, MESA, -7), petalo = new T.SphereGeometry(1,12,8);
  const flor = (x,y,z,t,c,incl) => { const q = new T.Group(); q.position.set(x,y,z); q.rotation.set(.75,0,incl); q.scale.setScalar(t); g.add(q); const m = plano(c); for (let i=0;i<6;i++) { const a = i/6*6.2832, p = pon(petalo, m, Math.cos(a)*.72,.3+(i%2)*.06,Math.sin(a)*.72,q); p.scale.set(.75,.1,.27); p.rotation.set(0,-a,0); p.rotateZ(.42); } for (let i=0;i<4;i++) { const p = pon(new T.SphereGeometry(.08,8,6), plano('#7a3b18'), Math.cos(i*1.57)*.17,.72,Math.sin(i*1.57)*.17,q); p.scale.y = 1.7; }
    const tallo = new T.CatmullRomCurve3([new T.Vector3(5.4,MESA+3.4,-7), new T.Vector3((5.4+x)/2+.1,(MESA+3.4+y)/2,z-.2), new T.Vector3(x,y,z)]); pon(new T.TubeGeometry(tallo,16,.09,6), verde); };
  flor(3.9,8.3,-7.3,1.25,'#f0a91f',.3); flor(7.4,8.1,-7.3,1.2,'#7d3f9e',-.35); flor(5.5,6.3,-6.5,1,'#f1e8ea',0); flor(3.4,5.5,-6.7,.85,'#f1e8ea',.4); flor(7.5,5.5,-6.9,.8,'#e0719b',-.4);
  for (const [x,y,r] of [[4.5,3.5,.9],[6.4,3.5,-.9],[4.9,2.8,.5],[6,4,-.35]]) { const h = pon(petalo, verde, x, y, -7.1); h.scale.set(.28,1,.1); h.rotation.z = r; }
  // pájaros de piña sobre una rama
  const rama = plano('#5a3c29'), pina = plano('#6b4226'), hueso = plano('#e9dfcb'), pico = plano('#e59a23');
  const tronco = (pts,r) => pon(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))),20,r,8), rama);
  pon(new T.CylinderGeometry(1.5,1.7,.5,24), rama, -15.8, PISO+.25, -3.6);
  tronco([[-15.8,PISO+.3,-3.6],[-15.6,-8,-3.6],[-16,-2,-3.6],[-15.8,4.3,-3.6]],.55); tronco([[-15.7,-7,-3.6],[-15.2,-5.4,-1.6],[-15,-3.5,.3]],.3); tronco([[-15.9,-3,-3.6],[-16.7,-1,-2.2],[-17,.9,-1.6]],.28);
  const pajaro = (x,y,z,t,dir) => { const q = new T.Group(); q.position.set(x,y,z); q.scale.set(t*dir,t,t); g.add(q); pon(new T.CylinderGeometry(1.15,1.15,.22,24), plano('#8a6240'), 0,0,0,q);
    for (const s of [-.25,.25]) pon(new T.CylinderGeometry(.06,.06,1.9,6), hueso, s,1,0,q);
    pon(new T.SphereGeometry(.85,16,12), pina, 0,2.6,0,q); const esc3 = new T.ConeGeometry(.24,.4,5); for (let i=0;i<54;i++) { const v = 1-2*(i+.5)/54, a = i*2.4, h = Math.sqrt(1-v*v), e = pon(esc3, i%3?pina:rama, Math.cos(a)*h*.9,2.6+v*.95,Math.sin(a)*h*.9,q); e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), new T.Vector3(Math.cos(a)*h,v*.6+.4,Math.sin(a)*h).normalize()); }
    pon(new T.TubeGeometry(new T.CatmullRomCurve3([[.4,3.2,0],[.75,4,0],[.35,4.9,0],[.45,5.6,0]].map(p => new T.Vector3(...p))),20,.15,8), hueso, 0,0,0,q); pon(new T.SphereGeometry(.27,14,10), hueso, .5,5.7,0,q); const k = pon(new T.ConeGeometry(.12,.6,10), pico, .98,5.66,0,q); k.rotation.z = -Math.PI/2; pon(new T.SphereGeometry(.05,8,6), negro, .62,5.78,.22,q); };
  pajaro(-15.8,4.4,-3.6,1.35,1); pajaro(-15,-3.4,.3,.68,1); pajaro(-17,1,-1.6,.62,-1);
  // caracola y vela roja
  const nacar = plano('#e8cdb0'); for (let i=0;i<7;i++) { const e = pon(new T.SphereGeometry(.62*Math.pow(.76,i),16,12), i%2?nacar:plano('#d9a98a'), -7.3-i*.1-(1-Math.pow(.76,i))*1.55, MESA+.55-(1-Math.pow(.76,i))*.2, 2.2); e.scale.set(.8,1,1); }
  pon(new T.LatheGeometry([[0,0],[.75,.05],[1,.7],[.8,1.35]].map(([x,y]) => new T.Vector2(x,y)),28), plano('#a3202e',{side:T.DoubleSide,transparent:true,opacity:.85,emissive:color('#7a1018')}), 7.8, MESA+.02, 1.9); luz('#ff8a3d',7.8,MESA+1.1,2.2,4.6,.75);
  // el árbol de la casa, a la derecha
  const A = new T.Group(); A.position.set(21.4,PISO+1.2,-2.2); A.scale.set(4.6,6.6,4.6); g.add(A); const hoja = mat('#17523a',.8,0,{side:T.DoubleSide,flatShading:true}), bolas3 = ['#c62f39','#d8a336','#c9ccd0','#b02a86','#2f6fc0','#f1e3c8'].map(c => new T.MeshStandardMaterial({color:color(c),roughness:.25,metalness:.4,envMapIntensity:.8})), esf = new T.SphereGeometry(.105,16,12).scale(1,.7,1), lucitas = [];
  pon(new T.CylinderGeometry(.13,.16,1.6,14), rama, 0,.6,0,A);
  PISOS.forEach((p,k) => { if (!k) return; pon(piso(p), hoja, 0,0,0,A); for (let i=0;i<N;i+=2) { const a = i/N*6.2832+k*.17, r = radio(p,.93,true); pon(esf, bolas3[(i/2+k*2)%6], Math.cos(a)*r,p[0]-.06,Math.sin(a)*r,A); } for (let i=0;i<26;i++) { const a = i/26*6.2832, t = .55+.2*Math.sin(a*3+k), r = radio(p,t,true)+.04; lucitas.push(new T.Vector3(Math.cos(a)*r,p[1]+(p[0]-p[1])*t,Math.sin(a)*r)); } });
  A.add(new T.Points(new T.BufferGeometry().setFromPoints(lucitas), new T.PointsMaterial({map:brillo,color:color('#ffdc9a'),size:1.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
  // hartos regalos al pie del árbol: [ancho, alto, x, z, giro, piso de abajo, colores]
  const papeles = [['#c42f3b','#ffe2a6'],['#1f7355','#fff1da'],['#e0a233','#8a1f2e'],['#28598c','#f6e7cf'],['#f3e6d2','#c42f3b'],['#7c3f92','#ffd98a'],['#2a9488','#fff1da'],['#d9698c','#fff4ea']];
  [[3.6,3.4,15.6,-5.6,.1,0],[3.2,4.4,26.6,-5.6,-.1,0],[3.8,3,15.8,.2,-.12,0],[3,4.6,20.2,3,.12,0],[3.8,3.2,25.4,1.6,.1,0],[3.2,2.6,16,5.6,.2,0],[4.2,2.8,21.4,8,-.1,0],[2.8,3.6,26.6,6.8,.15,0],[2.6,2.2,16,.2,.2,4.5],[2.5,2,21.4,8,.25,4.2],[2.3,2.4,11.6,8.4,-.2,0],[2.4,2,16,10.6,.15,0],[2.3,2.1,16,5.6,-.15,3.95],[2.6,2.8,31,1,-.1,0]].forEach(([w,h,x,z,r,b],i,todos) => {
    const cerca = q => Math.hypot(q[2]-x,q[3]-z) < 1, abajo = b && todos.find(q => !q[5] && cerca(q)), encima = !b && todos.some(q => q[5] && cerca(q));
    const c = regalo3d(papeles[i*3%8],w,h,0,0,r); c.position.set(x,PISO+(abajo?abajo[1]*1.11+.02:0),z);
    if (encima) c.userData.tapa.children.slice(3).forEach(o => c.userData.tapa.remove(o));
    c.traverse(o => { o.castShadow = o.receiveShadow = false; }); g.add(c);
    if (!b) { const q = pon(new T.PlaneGeometry(w*2,w*1.8), new T.MeshBasicMaterial({map:brillo,color:0x000000,transparent:true,opacity:.6,depthWrite:false}), x, PISO+.07, z); q.rotation.x = -Math.PI/2; }
  });
  // guirnalda de luces cálidas en la pared
  const hilo = []; for (let i=0;i<=60;i++) { const x = -22+i*44/60; hilo.push(new T.Vector3(x, 11.6-Math.abs(Math.sin((x+22)/44*Math.PI*4))*1.5, PARED+.5)); }
  pon(new T.TubeGeometry(new T.CatmullRomCurve3(hilo),180,.05,5), plano('#2b3a2c'));
  g.add(new T.Points(new T.BufferGeometry().setFromPoints(hilo), new T.PointsMaterial({map:brillo,color:color('#ffcf7a'),size:1.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
  // a la izquierda, el refri y el barril (se ven en pantallas anchas)
  const RX = -25.8, frente = -2.4; // centro del refri y dónde va su puerta
  caja(15,25,7,plano('#1d2126'),RX,PISO+12.5,-6); caja(14,4.4,.2,plano('#a81f2b'),RX,PISO+22,frente);
  pon(new T.PlaneGeometry(13.6,17), new T.MeshLambertMaterial({color:color('#5b7078'),emissive:color('#16242a')}), RX,PISO+10.2,frente-.04);
  for (let i=0;i<4;i++) caja(13.6,.16,.14,plano('#aab6ba'),RX,PISO+2.4+i*4.1,frente+.05);
  caja(.5,17,.24,plano('#1d2126'),RX,PISO+10.2,frente+.1); for (const s of [-1,1]) caja(.24,5,.3,plano('#c3cbce'),RX+s*.75,PISO+10.6,frente+.2);
  // botellas en las repisas
  const botella = new T.LatheGeometry([[0,0],[.5,0],[.52,1.5],[.2,2.2],[.2,2.75],[0,2.75]].map(([x,y]) => new T.Vector2(x,y)),14).scale(1,1,.25), lugar = new T.Matrix4();
  ['#7c2430','#3f6b46','#c98a35'].forEach((c,k) => { const m = new T.InstancedMesh(botella, plano(c), 16); let n = 0; for (let r=0;r<4;r++) for (let q=0;q<12;q++) if ((r+q)%3===k) m.setMatrixAt(n++, lugar.makeTranslation(RX+(q<6?-6.2:1.45)+(q%6)*.96, PISO+2.5+r*4.1, frente+.14)); m.count = n; g.add(m); });
  const barril = pon(new T.LatheGeometry([[0,-3.6],[2.5,-3.6],[3.2,-1.6],[3.35,0],[3.2,1.6],[2.5,3.6],[0,3.6]].map(([x,y]) => new T.Vector2(x,y)),36), madera, RX, PISO+28.4, -6); barril.rotation.z = Math.PI/2; for (const x of [-2,2]) { const a = pon(new T.CylinderGeometry(3.24,3.24,.5,36,1,true), negro, RX+x, PISO+28.4, -6); a.rotation.z = Math.PI/2; }
  return g;
}
function ponGlobo(k) { const S = 1+k*CRECE; globo.scale.setScalar(S); globo.position.set(0, perfil(BORDE*S), ATRAS*k); }
/* Desde adentro la pieza se ve desenfocada: se le saca una foto chica desde lejos y se difumina */
function haceFondo() {
  fondo = new T.Mesh(new T.PlaneGeometry(2,2), new T.ShaderMaterial({transparent:true, depthWrite:false, uniforms:{m:{value:null}, o:{value:0}, z:{value:.99}, c:{value:new T.Color(persona.colores.cielo)}},
    vertexShader:'varying vec2 u;uniform float z;void main(){u=uv;gl_Position=vec4(position.xy,z,1.);}',
    fragmentShader:'varying vec2 u;uniform sampler2D m;uniform float o;uniform vec3 c;void main(){vec3 a=texture2D(m,u).rgb;a=mix(a,c,.26+.46*smoothstep(.6,.86,u.y));gl_FragColor=vec4(a*.92,o);}'}));
  fondo.frustumCulled = false; fondo.renderOrder = -3; mundo.add(fondo);
}
function fotoFondo() {
  if (!fondo || !cam.aspect) return;
  const w = 128, h = Math.max(16, Math.round(w/cam.aspect)), rt = new T.WebGLRenderTarget(w,h), antes = avance, ocultos = [];
  rt.texture.encoding = T.sRGBEncoding;
  const oculta = o => { if (o.visible) { o.visible = false; ocultos.push(o); } };
  mundo.children.forEach(o => o !== globo && oculta(o)); globo.children.forEach(o => o !== cuarto && oculta(o)); copos.visible = false;
  const v = cuarto.visible; cuarto.visible = true; avance = 0; retrato = true; ponGlobo(0); camara();
  ren.setRenderTarget(rt); ren.clear(); ren.render(esc,cam); let a = new Uint8Array(w*h*4); ren.readRenderTargetPixels(rt,0,0,w,h,a); ren.setRenderTarget(null); rt.dispose();
  const R = Math.max(2,Math.round(Math.min(w,h)*.016));
  for (let v2=0;v2<4;v2++) { const b = new Uint8Array(a.length), hor = v2%2===0; for (let y=0;y<h;y++) for (let x=0;x<w;x++) for (let c=0;c<4;c++) { let q = 0; for (let k=-R;k<=R;k++) { const X = hor?Math.min(w-1,Math.max(0,x+k)):x, Y = hor?y:Math.min(h-1,Math.max(0,y+k)); q += a[(Y*w+X)*4+c]; } b[(y*w+x)*4+c] = q/(2*R+1); } a = b; }
  const t = new T.DataTexture(a,w,h,T.RGBAFormat); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; fondo.material.uniforms.m.value?.dispose(); fondo.material.uniforms.m.value = t;
  ocultos.forEach(o => o.visible = true); cuarto.visible = v; avance = antes; retrato = false; ponGlobo(antes); camara();
}
function etapa(t, dt) { // t: segundos desde que se rompe el papel
  avance = suave(tope((t-5.9)/4.3)); const ida = suave(tope((t-2.5)/2.9)), vuelta = suave(tope((t-5.5)/2)); paneo = (7.6+(-7.8-7.6)*ida)*(1-vuelta);
  const S = 1+avance*CRECE, R = BORDE*S;
  manto.userData.crece(R, avance);
  ponGlobo(avance);
  cuarto.visible = avance < .61; fondo.material.uniforms.o.value = tope((avance-.3)/.3); fondo.visible = avance > .3;
  adentro.material.uniforms.o.value = tope((avance-.3)/.5);
  sombra.visible = avance < .93; copos.visible = false;
  remolino.geometry.setDrawRange(0, 260+Math.round(540*avance)); remolino.material.size = mezcla(.34,.2,avance);
  const agita = .45+3.2*Math.exp(-Math.max(0,t-1)*.7), q = remolino.geometry.attributes.position;
  remolino.userData.datos.forEach((d,i) => { d.a += dt*.45*d.v*agita; d.y -= dt*.55*d.v; if (d.y < 0) d.y = 5.1; const r = d.u*Math.sqrt(Math.max(.01,(RB-.12)**2-(d.y-CY)**2)); q.setXYZ(i,Math.cos(d.a)*r,d.y+Math.sin(d.a*2+i)*.08,Math.sin(d.a)*r); }); q.needsUpdate = true;
  const g = suave(tope((t-5.9)/4.8))*Math.PI*2; arbol.rotation.y += g-giroPrevio; giroPrevio = g;
  camara(); fondo.material.uniforms.z.value = new T.Vector3(0,1,ATRAS*avance-RB*S).project(cam).z;
  if (t > 10.1 && $('pagina').classList.contains('intro')) termina();

}

/* Un piso del árbol: un cono de papel plegado, con N puntas */
const radio = (p, t, punta) => (p[3]+(p[2]-p[3])*Math.pow(t,1.12)) * (1+(punta?.07:-.13)*t);
function piso(p) {
  const v = [], pt = (i,t) => { const a = i/(2*N)*Math.PI*2, par = i%2===0, r = radio(p,t,par); return [Math.cos(a)*r, p[1]+(p[0]-p[1])*t-(par?.1*t*t:0), Math.sin(a)*r]; };
  for (let i=0;i<2*N;i++) for (let k=0;k<4;k++) { const a=pt(i,k/4),b=pt(i+1,k/4),c=pt(i,(k+1)/4),d=pt(i+1,(k+1)/4); v.push(...a,...b,...c,...b,...d,...c); }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(v,3)); g.computeVertexNormals(); return g;
}
function regalo3d([papel, cinta], w, h, x, z, giroY) {
  const g = new T.Group(), P = mat(papel,.45), C = mat(cinta,.3,.1), tapa = new T.Group();
  g.add(malla(new T.BoxGeometry(w,h,w),P,0,h/2,0), malla(new T.BoxGeometry(w*.2,h*1.005,w*1.02),C,0,h/2,0), malla(new T.BoxGeometry(w*1.02,h*1.005,w*.2),C,0,h/2,0));
  const a = w*1.1, e = h*.22;
  tapa.add(malla(new T.BoxGeometry(a,e,a),P), malla(new T.BoxGeometry(w*.2,e*1.04,a*1.02),C), malla(new T.BoxGeometry(a*1.02,e*1.04,w*.2),C));
  for (const s of [-1,1]) { const l = malla(new T.TorusGeometry(w*.17,w*.055,10,24),C,s*w*.18,e/2+w*.13,0); l.scale.set(1.15,.8,1.5); l.rotation.z = s*.5; tapa.add(l); }
  tapa.add(malla(new T.SphereGeometry(w*.09,16,12),C,0,e/2+w*.06,0));
  tapa.position.y = h; g.add(tapa); g.position.set(x,suelo(x,z)-.02,z); g.rotation.y = giroY;
  g.userData = {tapa, y:h, abre:0, piso:g.position.y}; return g;
}
const suelo = (x,z) => Math.sqrt(Math.max(0, 196-x*x-z*z))-14;

function arma() {
  if (!ren) inicia();
  if (mundo) { esc.remove(mundo); mundo.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); }
  mundo = new T.Group(); arbol = new T.Group(); brillos = []; esc.add(mundo); mundo.add(arbol);
  manto = haceManto(mat(persona.colores.nieve,.95)); mundo.add(manto, haceGlobo());
  arbol.add(malla(new T.CylinderGeometry(.2,.27,.9,20), mat('#6d3f2a',.8), 0,.3,0));
  const papel = mat(persona.arbol,.62,0,{side:T.DoubleSide, flatShading:true, envMapIntensity:.24});
  const cable = mat('#2b2222',.7), oro = mat('#d9a441',.3,.8);
  const bola = new T.SphereGeometry(1,28,20), gajo = new T.SphereGeometry(1,40,20), q = gajo.attributes.position;
  for (let i=0;i<q.count;i++) { const a = Math.atan2(q.getZ(i),q.getX(i)), f = 1-.07*Math.abs(Math.sin(a*5)); q.setXYZ(i,q.getX(i)*f,q.getY(i)*.95,q.getZ(i)*f); } gajo.computeVertexNormals();
  const esferas = persona.esferas.map(c => mat(c,.2,.45)), focos = [[],[],[],[]]; let n = 0, f = 0;
  PISOS.forEach((p, k) => {
    arbol.add(malla(piso(p), papel));
    // esferas colgando de las puntas del papel
    const cada = k<2 ? 3 : k<4 ? 6 : 9;
    for (let i=k%2; i<N; i+=cada) {
      const a = i/N*Math.PI*2, r = radio(p,1,true), R = [.15,.14,.125,.11,.09][k]*(n%4===1?.82:1), y = p[0]-.1;
      const o = malla(n%3===0?gajo:bola, esferas[n%3], Math.cos(a)*r, y-R-.05, Math.sin(a)*r); o.scale.setScalar(R); arbol.add(o);
      arbol.add(malla(new T.CylinderGeometry(R*.24,R*.24,R*.3,12), oro, Math.cos(a)*r, y-.03, Math.sin(a)*r)); n++;
    }
    // guirnalda de luces
    const pts = [], M = [34,28,22,16,10][k], fase = k*1.3;
    for (let i=0;i<M;i++) { const a = i/M*Math.PI*2, t = .6+.13*Math.sin(a*3+fase), r = radio(p,t,true)+.025; const v = new T.Vector3(Math.cos(a)*r, p[1]+(p[0]-p[1])*t-.03, Math.sin(a)*r); pts.push(v); focos[f++%4].push(v); }
    arbol.add(malla(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true), M*4, .011, 5, true), cable));
  });
  const halo = punto();
  focos.forEach((ps, i) => {
    const m = new T.InstancedMesh(new T.SphereGeometry(.042,12,8), new T.MeshBasicMaterial(), ps.length), M4 = new T.Matrix4();
    ps.forEach((v,j) => m.setMatrixAt(j, M4.makeTranslation(v.x,v.y,v.z)));
    const h = new T.Points(new T.BufferGeometry().setFromPoints(ps.map(v => v.clone().multiply(new T.Vector3(1.04,1,1.04)))), new T.PointsMaterial({map:halo,size:.34,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    arbol.add(m,h); brillos.push({m,h});
  });
  pintaLuces();
  const e = new T.Shape(); for (let i=0;i<10;i++) { const a = i*Math.PI/5+Math.PI/2, r = i%2?.15:.33; e[i?'lineTo':'moveTo'](Math.cos(a)*r, Math.sin(a)*r); }
  const est = malla(new T.ExtrudeGeometry(e,{depth:.06,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:2}).center(), mat('#ffc94d',.28,.5,{emissive:color('#a86400'),emissiveIntensity:.5}), 0,4.42,0); arbol.add(est);
  const aura = new T.Sprite(new T.SpriteMaterial({map:halo,color:color(persona.colores.a),transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending})); aura.scale.setScalar(2.4); aura.position.y = 4.42; mundo.add(aura);
  cajas3d = [[.54,.48,-1.56,1.66,.3],[.58,.4,-.54,2.24,-.15],[.48,.6,.46,2.24,.2],[.54,.44,1.5,1.7,-.3]].map(([w,h,x,z,g],i) => regalo3d(persona.cajas[i],w,h,x,z,g));
  cajas3d.forEach((c,i) => { c.traverse(o => o.userData.i = i); mundo.add(c); });
  haceFondo();
  arbol.scale.setScalar(.88); aura.position.y = 4.42*.88;
  arbol.rotation.y = 0; vel = 0; giroPrevio = 0;
  avance = quieto ? 1 : 0; inicio = quieto ? null : -1;
  etapa(quieto ? 99 : 0, 0);
  encuadra();
}
function pintaLuces() { brillos.forEach(({m,h},i) => { const c = color(persona.luces[(i+giro)%4]); m.material.color.copy(c); h.material.color.copy(c); }); }

function cuadro(ms) {
  const dt = Math.min(.05,(ms-anterior)/1000); anterior = ms;
  if ($('pagina').hidden || !mundo) return;
  if ($('caja').open && performance.now()-abierta > 900) return; // con un regalo abierto el árbol descansa
  if (inicio === -1) inicio = ms;
  if (inicio !== null) etapa((ms-inicio)/1000, dt);
  if (!agarre) { arbol.rotation.y += (quieto?0:.16*dt)+vel; vel *= .94; }
  adentro.material.uniforms.g.value = arbol.rotation.y;
  brillos.forEach(({h},i) => h.material.opacity = quieto ? .6 : .45+.4*Math.sin(ms/520+i*1.6));
  cajas3d.forEach((c,i) => { const u = c.userData, meta = $('regalos').children[i]?.classList.contains('abierto')?1:0; u.abre += (meta-u.abre)*Math.min(1,dt*6); u.tapa.position.y = u.y+u.abre*.2; u.tapa.rotation.z = u.abre*.3; const s = (ms/1000+4-i*.35)%4; c.position.y = u.piso+(quieto||meta||s>.5?0:Math.sin(s/.5*Math.PI)*.13); });
  if (!quieto) { const p = copos.geometry.attributes.position; for (let i=0;i<p.count;i++) { let y = p.getY(i)-dt*(.35+i%5*.09); if (y<-1) y = 8; p.setY(i,y); p.setX(i,p.getX(i)+Math.sin(ms/1400+i)*dt*.12); } p.needsUpdate = true; }
  ren.render(esc,cam);
}
let agarre = null, arrastro = false, abierta = 0;
$('lienzo').addEventListener('pointerdown', e => { agarre = {x:e.clientX, x0:e.clientX, y0:e.clientY, mov:false}; $('lienzo').setPointerCapture(e.pointerId); });
$('lienzo').addEventListener('pointermove', e => { if (!agarre || !arbol || avance < 1) return; const d = e.clientX-agarre.x; agarre.x = e.clientX; if (Math.hypot(e.clientX-agarre.x0,e.clientY-agarre.y0)>7) agarre.mov = true; if (agarre.mov) { vel = d*.009; arbol.rotation.y += vel; } });
$('lienzo').addEventListener('pointercancel', () => { agarre = null; arrastro = true; });
$('lienzo').addEventListener('pointerup', () => { arrastro = !!agarre?.mov; agarre = null; });
// se abre en el click y no antes: si no, el mismo toque cae sobre la ventana recién abierta y la cierra
$('lienzo').addEventListener('click', e => {
  if (arrastro || !mundo || avance < 1) return;
  const b = $('lienzo').getBoundingClientRect(), rayo = new T.Raycaster();
  rayo.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1, 1-(e.clientY-b.top)/b.height*2), cam);
  const g = rayo.intersectObjects(cajas3d,true)[0];
  let i = g ? g.object.userData.i : -1;
  if (i < 0) { // un toque cerca del regalo también vale
    let mejor = 46;
    cajas3d.forEach((c,k) => { const v = c.position.clone(); v.y += .3; v.project(cam); const d = Math.hypot((v.x+1)/2*b.width+b.left-e.clientX, (1-v.y)/2*b.height+b.top-e.clientY); if (d < mejor) { mejor = d; i = k; } });
  }
  if (i >= 0) abre(i);
  else if (rayo.intersectObject(arbol,true).length) { giro++; pintaLuces(); }
});

/* ---------- Regalos ---------- */
function dibujaRegalos() {
  $('regalos').innerHTML = persona.regalos.map((r,i) => r.playlist ? 'Playlist' : 'Foto '+(i+1)).map((t,i) => `<button type="button" data-i="${i}">${t}</button>`).join('');
}
$('regalos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) abre(+b.dataset.i); });
function abre(i) {
  if ($('caja').open) return;
  abierta = performance.now();
  $('regalos').children[i].classList.add('abierto');
  const r = persona.regalos[i]; r.playlist ? abreMusica(r.playlist) : abreFoto(r, i);
}

function boton(texto, clase, fn) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn '+clase; b.textContent = texto; b.onclick = fn; return b;
}
const cerrar = () => boton('Cerrar','sec',() => $('caja').close());

const DISCO = `<svg class="disco" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#17110f"/><g fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2"><circle cx="100" cy="100" r="82"/><circle cx="100" cy="100" r="64"/></g><path d="M100 100L62 10A98 98 0 0 1 104 2ZM100 100L138 190A98 98 0 0 1 96 198Z" fill="#fff" opacity=".18"/><circle cx="100" cy="100" r="42" fill="var(--b)"/><path d="M100 58a42 42 0 0 1 0 84z" fill="var(--a)"/><circle cx="100" cy="100" r="8" fill="#17110f"/></svg>`;
function abreFoto(r, i) {
  $('cajaTitulo').textContent = 'Una foto con carta';
  $('cajaCuerpo').innerHTML = `<div class="escena"><div class="carta"><div class="cara frente"><div class="pie"></div></div><div class="cara dorso" tabindex="0"></div></div></div>`;
  const carta = $('cajaCuerpo').querySelector('.carta'), frente = carta.children[0], dorso = carta.children[1];
  // la cámara de "Aquí va una foto", para cuando el archivo todavía no está
  const vacia = document.createElement('div'); vacia.className = 'vacia';
  vacia.innerHTML = '<div><svg viewBox="0 0 100 74" aria-hidden="true"><rect y="12" width="100" height="62" rx="9" fill="#fff"/><path d="M32 12l7-12h22l7 12z" fill="#fff"/><circle cx="50" cy="43" r="21" fill="var(--cielo2)"/><circle cx="50" cy="43" r="13" fill="var(--a)"/></svg>Aquí va una foto</div>';
  let f = vacia;
  if (r.foto) { f = new Image(); f.alt = r.pie; f.onerror = () => f.replaceWith(vacia); f.src = r.foto; }
  frente.prepend(f); frente.classList.toggle('ancha', !!r.ancha);
  frente.querySelector('.pie').textContent = r.pie;
  const firma = () => { const f = document.createElement('div'); f.className = 'firma'; f.textContent = r.firma || FIRMAS[i%FIRMAS.length]; dorso.append(f); dorso.scrollTop = dorso.scrollHeight; };
  dorso.inert = true; if (r.leida) { dorso.textContent = r.carta; firma(); }
  const salir = cerrar(); let leyendo = false;
  const gira = () => {
    if (leyendo) return;
    const v = carta.classList.toggle('vuelta'); dorso.inert = !v; frente.inert = v; b.textContent = v ? 'Ver la foto' : 'Leer la carta';
    if (!v || r.leida) return;
    leyendo = true; b.disabled = true; b.textContent = 'Leyendo la carta';
    escribe(dorso, r.carta, () => { firma(); leyendo = false; r.leida = true; cerrada = false; b.disabled = false; b.textContent = 'Ver la foto'; salir.hidden = false; });
  };
  const b = boton('Leer la carta','',gira);
  cerrada = !r.leida; salir.hidden = cerrada;
  carta.onclick = gira;
  const c = r.cancion || {}, tema = document.createElement('div'); tema.className = 'tema';
  tema.innerHTML = DISCO+'<span></span>'; const caj = CAJITAS[i%CAJITAS.length], rotulo = () => { tema.querySelector('span').textContent = !c.audio && caj.falla ? caj.cajita+' (cajita musical)' : c.nombre || caj.nombre; }; rotulo(); alFallar = rotulo;
  if (c.url) { const a = document.createElement('a'); a.href = c.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Spotify'; tema.append(a); }
  const pausa = document.createElement('button'), pinta = () => { pausa.textContent = mudo ? 'Tocar' : 'Pausar'; tema.firstChild.classList.toggle('para', mudo); };
  pausa.type = 'button'; pausa.onclick = () => { silencio(!mudo); pinta(); }; tema.append(pausa); pinta();
  $('cajaCuerpo').append(tema);
  if (cFoto.a.src) cFoto.a.currentTime = 0; // cada foto parte su canción desde el principio
  suena(c.audio ? {...CAJITAS[i%CAJITAS.length], audio:c.audio, falla:false} : CAJITAS[i%CAJITAS.length]); baja(false);
  $('acciones').replaceChildren(b, salir);
  $('caja').showModal();
}

function abreMusica(p) {
  $('cajaTitulo').textContent = p.nombre;
  $('cajaCuerpo').innerHTML = '<div class="funda">Aquí va el código de la playlist</div>';
  const funda = $('cajaCuerpo').querySelector('.funda');
  if (p.codigo) { const im = new Image(); im.src = p.codigo; im.alt = 'Código de Spotify de la playlist'; funda.replaceChildren(im); }
  else if (p.url && window.qrcode) { const q = qrcode(0,'M'); q.addData(p.url); q.make(); funda.innerHTML = q.createSvgTag({cellSize:4, margin:0, scalable:true}); }
  if (p.url) { const n = document.createElement('p'); n.className = 'nota'; n.textContent = 'Escanéalo con otro celular o toca el botón.'; $('cajaCuerpo').append(n); }
  if (p.canciones.length) { const l = document.createElement('ul'); l.className = 'temas'; p.canciones.forEach(t => { const li = document.createElement('li'); li.textContent = t; l.append(li); }); $('cajaCuerpo').append(l); }
  let b;
  if (p.url) { b = document.createElement('a'); b.className = 'btn'; b.href = p.url; b.target = '_blank'; b.rel = 'noopener'; b.textContent = 'Abrir en Spotify'; }
  $('acciones').replaceChildren(...(b ? [b] : []), cerrar());
  $('caja').showModal();
}
$('caja').addEventListener('click', e => { if (!cerrada && e.target === $('caja') && performance.now()-abierta > 500) $('caja').close(); });
}
