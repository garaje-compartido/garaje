// Copyright 2026 Salvador González (https://github.com/salvagzpr). Uso no comercial: véanse LICENSE.md y CONDICIONES.md, en la raíz del repositorio.
// Todo lo propio de este coche. Lo que se cambie aquí cambia en toda la aplicación. Sin datos personales: la matrícula y los apuntes solo están en el dispositivo.
(()=>{
// ve3d: modelo, sombra, cámara inicial, faros y colores {material:[color, metalizado, rugosidad, barniz]}
const P=window.PROPIO={id:'berlingo',n:'Citroën Berlingo',mot:'1.9 D, 69 CV',col:'Gris plata',neu:'175/70 R14',color:'#2f5742',fuego:'diésel',luz:[.56,.712,1.98],pil:[.74,.80,-1.95],ej:[1.242,-1.424],z:[2.05,-2.05],alto:1.80,capo:1.0,luna:[0,1.35,.85],esp:[.98,1.12,.55],baca:0,
 datos:[['Motor','1.9 diésel, 1.868 cm³, sin turbo'],['Potencia','69 CV a 4.600 rpm'],['Par máximo','125 Nm a 2.500 rpm'],['Velocidad máxima','142 km/h'],['Consumo mixto oficial','6,6 l/100 km'],['Depósito','60 l'],['Carga sin asientos traseros','2.800 l'],['Longitud','4,11 m'],['Anchura','1,72 m'],['Altura','1,80 m'],['Entre ejes','2,69 m'],['Peso','1.260 kg'],['Neumáticos de serie','175/70 R14'],['Frenos','disco de 266 mm delante, tambor de 228 mm detrás']],
 aviso:'Son los datos del 1.9 D Combi SX. Quitar o poner asientos puede afectar a las plazas autorizadas: conviene preguntarlo en la ITV.',
 f:[['km77','https://www.km77.com/coches/citroen/berlingo/1996/estandar/sx/berlingo-19d-combi-sx/datos']],
 cred:'Modelo 3D derivado de <a href="https://sketchfab.com/3d-models/peugeot-partner-2004-188d3703aa2c4f9087a9efb75396c3b9">Peugeot Partner 2004</a>, de DR1KING100K, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modificado.',
ve3d:{m:['modelos/berlingo.glb'],s:[2.7,5.1],ini:{az:-36,el:8,d:7.3,t:[0,.78,.03]},luz:{f:[.56,.712,1.98],t:[.74,.80,-1.93],c:0xffe6bd},col:{pintura:[0xb7b8ba,.5,.36],plastico:[0x34383c,0,.68],rojovidrio:[0x6b0c10,0,.18],interior:[0x26292c,0,.9],salpicadero:[0x33383c,0,.8],cromo:[0xeef2f4,.4,.25],llantaplata:[0xcdd3d6,.45,.38]}}};
P.dir='berlingo';// prefijo de los datos guardados: no cambiar
const gas=P.fuego=='gasolina',die=P.fuego=='diésel';
P.piezas={motor:'Motor',aceite:'Aceite y filtros',distribucion:'Correas',refrigeracion:'Refrigeración',electrico:die?'Batería, arranque y calentadores':gas?'Batería, arranque y bujías':'Batería y arranque',luces:'Faros y bombillas',limpia:'Limpiaparabrisas',embrague:'Embrague y cambio',frenos:'Frenos',suspension:'Amortiguación y dirección',neumaticos:'Neumáticos',retrovisor:'Retrovisores',interior:'Interior y climatización',itv:P.itv||'ITV',pilotos:'Pilotos traseros',escape:'Escape',carroceria:'Carrocería',papeles:'Seguro y papeles',otros:'Otros'};
// Dónde está cada cosa en el modelo y consejos generales, válidos para cualquier coche. Sin plazos ni cantidades que dependan del motor.
const[zf,zr]=P.z,[ed,et]=P.ej,H=P.alto,q=H/1.5,m='Mire el plazo en el manual o pregunte en el taller.';
P.pz={
motor:{a:[0,P.capo,zf-.55],c:[-22,30,3.4*q],que:'Las posiciones bajo el capó son aproximadas: el modelo no lleva motor.',ojo:'Con el motor caliente, no abra el circuito de refrigeración ni acerque las manos al ventilador.',quien:'Taller'},
aceite:{a:[-.28,P.capo-.02,zf-.50],c:[-30,32,3*q],que:'El aceite separa las piezas que rozan, se lleva el calor y arrastra la suciedad. El filtro la retiene.',cuando:'Mire el nivel cada mes, en llano y con el motor frío. '+m,ojo:'El aceite caliente quema. Lleve el usado a un punto limpio.',quien:'Casa: nivel. Taller: cambio'},
distribucion:{a:[-.52,P.capo-.08,zf-.62],c:[-52,24,3.2*q],que:'Une el movimiento de los pistones con el de las válvulas. Si se rompe, puede arruinar el motor.',cuando:'Va por kilómetros y también por años. '+m,quien:'Taller'},
refrigeracion:{a:[0,.42,zf-.02],c:[-14,8,3*q],que:'El anticongelante enfría el motor y evita la corrosión.',cuando:'Mire el nivel cada mes, en frío.',ojo:'No abra el tapón con el motor caliente: sale líquido hirviendo a presión.',quien:'Casa: nivel. Taller: cambio'},
electrico:{a:[.40,P.capo-.02,zf-.52],c:[24,30,3*q],que:die?'La batería mueve el arranque; los calentadores ayudan al diésel a encender en frío.':gas?'La batería mueve el arranque; las bujías encienden la gasolina.':'La batería mueve el arranque y alimenta todo lo eléctrico.',cuando:'Si arranca con pereza, pida que midan la batería.',quien:'Taller'},
luces:{a:[P.luz[0],P.luz[1],P.luz[2]+.06],c:[24,8,2.6*q],n:['luces'],que:'Ver y que le vean.',cuando:'Compruebe todas las luces antes de un viaje. Puede probarlas aquí con el botón del faro.',quien:'Casa o taller'},
limpia:{a:P.luna,c:[-16,30,2.9*q],n:['limpia'],que:'Las escobillas barren el agua del cristal.',cuando:'Cada año, o en cuanto dejen rayas.',ojo:'Sujete el brazo al quitar la escobilla: si cae, puede romper el cristal.',quien:'Casa'},
embrague:{a:[.30,.34,ed+.15],c:[38,6,3*q],que:'Une y separa el motor de las ruedas para cambiar de marcha.',cuando:'Si patina o cuesta meter la marcha, llévelo al taller.',quien:'Taller'},
frenos:{a:[.82,.32,et],c:[106,5,2.7*q],n:['frenos'],que:'Las pastillas aprietan los discos; en algunos coches, detrás hay tambores.',cuando:'Si chirría, vibra o el pedal baja más de lo normal, no espere.',ojo:'Son una pieza de seguridad: mejor en un taller.',quien:'Taller'},
suspension:{a:[.80,.66,ed],c:[62,10,2.9*q],que:'Mantiene las ruedas pegadas al suelo.',cuando:'Si rebota, se va de lado o los neumáticos se gastan de un solo borde.',quien:'Taller'},
neumaticos:{a:[.88,.32,ed],c:[76,5,2.7*q],n:['neumaticos'],que:'Lo único que toca la carretera.',donde:'Las medidas autorizadas están en la ficha técnica. Las que lleva, en el flanco.',cuando:'Presión cada mes y antes de viajar, en frío. El dibujo no puede bajar de 1,6 mm.',quien:'Casa: presión. Taller: cambio'},
retrovisor:{a:P.esp,c:[52,12,2.4*q],que:'Limpios y bien orientados.',quien:'Casa'},
interior:{a:[0,H*.72,.10],c:[-26,20,3.6*q],que:'El filtro del habitáculo limpia el aire que entra.',cuando:'Si los cristales se empañan o huele a humedad, mire ese filtro.',quien:'Casa o taller'},
itv:{a:[-.42,H*.80,P.luna[2]-.05],c:[-20,20,3*q],que:P.itv?'Inspección obligatoria. Con matrícula holandesa se llama APK.':'Inspección obligatoria.',cuando:'Manda la fecha de sus papeles.',quien:'Estación de inspección'},
pilotos:{a:P.pil,c:[152,8,2.9*q],n:['pilotos'],que:'Posición, freno, intermitente y marcha atrás.',cuando:'Pida a alguien que pise el freno mientras usted mira.',quien:'Casa o taller'},
escape:{a:[.42,.24,zr+.12],c:[160,3,2.9*q],que:'Saca los gases y apaga el ruido.',cuando:'Si suena más o huele a gases dentro, vaya al taller cuanto antes.',ojo:'Los gases en el habitáculo son peligrosos.',quien:'Taller'},
carroceria:{a:[.90,H*.45,-.35],c:[62,10,4.6*q],que:'Chapa pintada con un barniz encima.',cuando:'Lave cuanto antes las sales y los excrementos: atacan el barniz.',quien:'Casa'}};
const D='Un año es una costumbre prudente. Manda el manual de su coche.';
P.cambios=[{k:'aceite',n:'Aceite y filtro de aceite',pz:'aceite',en:['aceite','motor'],re:/aceite/,g:'varilla',rep:12,de:D},{k:'aire',n:'Filtro de aire',pz:'aceite',en:['aceite','motor'],re:/filtros?( de| del)? aire|filtros$/,g:'aire',de:'Sin plazo propuesto. '+m},
 ...(gas?[{k:'bujias',n:'Bujías',pz:'electrico',en:['electrico','motor'],re:/buj[ií]as?/,g:'cabina',de:'Sin plazo propuesto. '+m}]:die?[{k:'gasoleo',n:'Filtro de gasóleo',pz:'aceite',en:['aceite','motor'],re:/filtro.*(gas[oó]leo|gasoil|combustible|di[eé]sel)/,g:'gasoleo',de:'Sin plazo propuesto. '+m}]:[]),
 {k:'habitaculo',n:'Filtro del habitáculo',pz:'interior',en:['interior','aceite'],re:/filtro.*(habit[aá]culo|polen|cabina)/,g:'cabina',rep:12,de:'Un año, o antes si los cristales se empañan. No todas las versiones lo llevan.'}];
// Oferta de instalación de Android: hay que recogerla en cuanto llega
addEventListener('beforeinstallprompt',e=>{e.preventDefault();P.ofrece=e;window.dibuja?.()});addEventListener('appinstalled',()=>{P.ofrece=null;window.dibuja?.()});
P.instalada=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;P.iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
})();
