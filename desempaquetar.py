"""Descomprime los ZIP subidos a la carpeta de un coche encima de lo que ya hay y los borra. Lo ejecuta GitHub al recibir un cambio.
El ZIP puede llevar los archivos sueltos o dentro de una carpeta. También vale en la raíz, si dentro solo hay una carpeta de coche."""
import pathlib,sys,zipfile
raiz=pathlib.Path(__file__).resolve().parent;COCHES=['208','expert','berlingo','caddy'];mal=0
FUERA=('vista.html','LEEME.txt','AGENTS.md','CLAUDE.md','LICENSE.md')  # son del paquete suelto o de todos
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
        for i,p in zip(n,P):
            if p.name in FUERA and len(p.parts)==1:continue
            f=raiz/coche/p;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(a.read(i))
        print(f'{z.name}: {len(P)} archivos en «{coche}»')
for destino in ['',*COCHES]:
    for z in sorted((raiz/destino).glob('*.zip')):
        try:abre(z,destino)
        except Exception as e:print(f'::error::{z.relative_to(raiz)}: {e}');mal=1
        z.unlink()
sys.exit(mal)
