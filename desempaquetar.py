"""Descomprime los ZIP subidos a la carpeta de un coche encima de lo que ya hay y los borra. Lo ejecuta GitHub al recibir un cambio.
El ZIP puede llevar los archivos sueltos o dentro de una carpeta. También vale en la raíz, si dentro solo hay una carpeta de coche.
Sirven también los ZIP que se repartieron antes de existir este repositorio: adapta() conserva los cambios del dueño y repone lo común."""
import datetime,json,pathlib,re,sys,zipfile
raiz=pathlib.Path(__file__).resolve().parent;COCHES=['406','208','expert','berlingo','caddy'];mal=0
FUERA=('vista.html','LEEME.txt','AGENTS.md','CLAUDE.md','LICENSE.md','LICENCIAS.txt')  # son del paquete suelto o de todos
AVISO='// Copyright 2026 Salvador González (https://github.com/salvagzpr). Uso no comercial: véanse LICENSE.md y CONDICIONES.md, en la raíz del repositorio.\n'
num=lambda t:int((re.search(r"C='mi-\w+-(\d+)'",t) or [0,0])[1])
def adapta(coche,antes,cambiados):
    """Repone el aviso de derechos y el paso de datos, sube la versión y apunta la novedad si no viene descrita."""
    d=raiz/coche;lee=lambda n:(d/n).read_text(encoding='utf-8');pon=lambda n,t:(d/n).write_text(t,encoding='utf-8')
    for n in('app.js','coche.js','escena.js','datos.js','cuentas.js'):
        if n in cambiados and 'Copyright 2026 Salvador González' not in lee(n):pon(n,AVISO+lee(n))
    if 'index.html' in cambiados and 'Copyright 2026 Salvador González' not in lee('index.html'):pon('index.html',re.sub(r'(?i)(<!doctype html>\s*)',r'\1<!-- Copyright 2026 Salvador González (https://github.com/salvagzpr). Uso no comercial: LICENCIAS.txt -->\n',lee('index.html'),count=1))
    if 'app.js' in cambiados:
        t=lee('app.js')
        t=t.replace('Aplicación de Salvador González, compartida para uso no comercial. ','').replace('>Créditos y licencia</a>','>Créditos</a>')
        if 'href="../"' not in t:t=t.replace('<a href="LICENCIAS.txt">','<a href="../">Garaje compartido</a> · <a href="LICENCIAS.txt">',1)
        if 'function traer(' not in t:t=t.rstrip('\n')+'\n'+(raiz/'traer.js').read_text(encoding='utf-8')
        pon('app.js',t)
    s=lee('sw.js');v=max(num(s),num(antes)+1);pon('sw.js',re.sub(r"(C='mi-\w+-)\d+'",rf"\g<1>{v}'",s,count=1))
    if 'novedades.json' not in cambiados and (utiles:=[n for n in cambiados if not n.startswith(('fuente/','vendor/')) and n!='sw.js']):
        try:l=json.loads(lee('novedades.json'))
        except Exception:l=[]
        l.insert(0,dict(titulo='Cambios sin describir',fecha=datetime.date.today().isoformat(),que='Su dueño ha subido una versión nueva y todavía no ha contado qué lleva. Ábrala para verlo.',archivos=utiles[:12]));pon('novedades.json',json.dumps(l,ensure_ascii=False,indent=1)+'\n')
def abre(z,destino):
    with zipfile.ZipFile(z) as a:
        n=[i for i in a.infolist() if not i.is_dir() and '__MACOSX' not in i.filename and not i.filename.endswith('.DS_Store')]
        if sum(i.file_size for i in n)>60e6:raise ValueError('ocupa demasiado')
        P=[pathlib.PurePosixPath(i.filename.replace('\\','/')) for i in n]
        if any(p.is_absolute() or '..' in p.parts for p in P):raise ValueError('lleva rutas no permitidas')
        # Quita las carpetas que envuelven todo: mi-expert/, garaje-main/expert/…
        coche=destino
        while P and all(len(p.parts)>1 for p in P) and len({p.parts[0] for p in P})==1 and P[0].parts[0] not in('modelos','vendor','fuente','novedades','img'):
            c=P[0].parts[0];P=[pathlib.PurePosixPath(*p.parts[1:]) for p in P]
            if c in COCHES:
                if destino and c!=destino:raise ValueError(f'es de «{c}», pero se ha subido a «{destino}»')
                coche=c;break
        if not coche:raise ValueError('súbalo a la carpeta de su coche')
        if any(p.parts[0] in COCHES or p.parts[0].startswith('.') for p in P):raise ValueError('debe llevar solo los archivos de un coche')
        sw=raiz/coche/'sw.js';antes=sw.read_text(encoding='utf-8') if sw.exists() else '';cambiados=[]
        for i,p in zip(n,P):
            f=raiz/coche/p
            if p.name in FUERA and len(p.parts)==1 and not(p.name=='LICENCIAS.txt' and not f.exists()):continue
            f.parent.mkdir(parents=True,exist_ok=True);b=a.read(i)
            if f.exists() and f.read_bytes()==b:continue
            f.write_bytes(b);cambiados.append(str(p))
        if cambiados:adapta(coche,antes,cambiados)
        print(f'{z.name}: {len(cambiados)} archivos cambiados en «{coche}»')
for destino in ['',*COCHES]:
    for z in sorted((raiz/destino).glob('*.zip')):
        try:abre(z,destino)
        except Exception as e:print(f'::error::{z.relative_to(raiz)}: {e}');mal=1
        z.unlink()
sys.exit(mal)
