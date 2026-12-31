// Copyright 2026 Salvador González (https://github.com/salvagzpr). Uso no comercial: véanse LICENSE.md y CONDICIONES.md, en la raíz del repositorio.
// Todo lo propio de este coche. Lo que se cambie aquí cambia en toda la aplicación. Sin datos personales: la matrícula y los apuntes solo están en el dispositivo.
// Es el coche de Salvador, sin sus datos. A diferencia de los otros cuatro, lleva motor y vano desmontables: las piezas, vistas y guías paso a paso están en mecanica.js.
(()=>{
// ve3d: modelo, sombra, cámara inicial y faros
const P=window.PROPIO={id:'coche',n:'Peugeot 406',mot:'2.0 HDi, 90 CV',col:'',neu:'',color:'#12323d',fuego:'diésel',
 datos:[['Motor','2.0 HDi, 1.997 cm³, con turbo'],['Potencia','90 CV a 4.000 rpm'],['Par máximo','205 Nm a 1.900 rpm'],['Velocidad máxima','180 km/h'],['Consumo mixto oficial','5,6 l/100 km'],['Depósito','70 l'],['Longitud','4,60 m'],['Anchura','1,77 m'],['Altura','1,41 m'],['Entre ejes','2,70 m'],['Maletero','430 l']],
 aviso:'Datos de catálogo del 406 berlina de 1999 a 2004 con el motor 2.0 HDi de 90 CV.',
 f:[['km77','https://www.km77.com/coches/peugeot/406/1999/berlina/pack/406-4p-sr-hdi-90-pack/datos'],['Encycarpedia','https://www.encycarpedia.com/es/peugeot/99-406-2-0-hdi-esplanade-berlina']],
 cred:'Modelo del coche: parte de <a href="https://sketchfab.com/3d-models/peugeot-406-v6-7cb921f0266d4a729e44ff69f7c0c730">Peugeot 406 V6</a>, de DR1KING100K, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modificado. Motor propio.',
 piezas:{motor:'Motor',aceite:'Aceite y filtros',distribucion:'Correas y damper',refrigeracion:'Refrigeración',electrico:'Arranque, batería y calentadores',luces:'Faros y bombillas',limpia:'Limpiaparabrisas',embrague:'Embrague y cambio',frenos:'Frenos',suspension:'Amortiguación y dirección',neumaticos:'Neumáticos',mandos:'Mandos y elevalunas',retrovisor:'Retrovisores',interior:'Interior y climatización',itv:'ITV',pilotos:'Pilotos traseros',escape:'Escape',carroceria:'Carrocería',papeles:'Seguro y papeles',otros:'Otros'},
 cambios:[{k:'aceite',n:'Aceite y filtro de aceite',pz:'aceite',en:['aceite','motor'],re:/aceite/,g:'varilla',rep:12,de:'Un año es una costumbre prudente. El manual del 406 HDi admite hasta 20.000 km o 2 años.'},
  {k:'aire',n:'Filtro de aire',pz:'aceite',en:['aceite','motor'],re:/filtros?( de| del)? aire|filtros$/,g:'aire',rep:12,de:'Un año, como el aceite.'},
  {k:'gasoleo',n:'Filtro de gasóleo',pz:'aceite',en:['aceite','motor'],re:/filtro.*(gas[oó]leo|gasoil|combustible|di[eé]sel)/,g:'gasoleo',de:'Sin plazo confirmado para su motor. Mírelo en el libro de mantenimiento o pregunte en el taller.'},
  {k:'habitaculo',n:'Filtro del habitáculo',pz:'interior',en:['interior','aceite'],re:/filtro.*(habit[aá]culo|polen|cabina)/,g:'cabina',rep:12,de:'Cada año, o antes si los cristales se empañan.'}],
 ve3d:{m:['modelos/406.glb','modelos/motor.glb'],s:[2.7,5.6],ini:{az:-34,el:9,d:7.3,t:[0,.62,.02]},luz:{f:[.66,.635,2.06],t:[.66,.80,-2.30],c:0xffe6bd}}};
P.dir='406';// prefijo de los datos guardados: no cambiar
// Oferta de instalación de Android: hay que recogerla en cuanto llega
addEventListener('beforeinstallprompt',e=>{e.preventDefault();P.ofrece=e;window.dibuja?.()});addEventListener('appinstalled',()=>{P.ofrece=null;window.dibuja?.()});
P.instalada=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;P.iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
})();
