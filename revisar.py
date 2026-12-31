"""Revisa las cuatro aplicaciones antes de subir un cambio. Uso: python3 revisar.py [carpeta]   No necesita instalar nada; si hay Node, comprueba también el código.
Con --privado solo busca datos personales."""
import json,pathlib,re,shutil,subprocess,sys
raiz=pathlib.Path(__file__).resolve().parent;COCHES=['406','208','expert','berlingo','caddy'];mal=[];priv=[];solo='--privado' in sys.argv
for k in [a for a in sys.argv[1:] if a!='--privado'] or COCHES:
    d=raiz/k;no=lambda t:mal.append(f'{k}: {t}');pr=lambda t:priv.append(f'{k}: DATOS PERSONALES. {t}')
    # Lo que la aplicación guarda para abrirse sin conexión tiene que existir
    s=(d/'sw.js').read_text(encoding='utf-8');m=re.search(r'FIJOS=(\[.*?\])',s,re.S)
    if not re.search(rf"C='mi-{k}-\d+'",s):no(f"en sw.js, C debe ser 'mi-{k}-número'")
    for f in json.loads(m[1]) if m else []:
        if f!='./' and not (d/f.split('?')[0]).exists():no(f'falta {f}, citado en sw.js')
    if f"P.dir='{k}'" not in (d/'coche.js').read_text(encoding='utf-8'):no('no cambie P.dir en coche.js: el dueño perdería sus apuntes')
    if 'Salvador González' not in (d/'app.js').read_text(encoding='utf-8'):no('falta el aviso de autoría de Salvador González en la primera línea de app.js')
    if not (d/'LICENCIAS.txt').exists():no('falta LICENCIAS.txt')
    try:
        for i,x in enumerate(json.loads((d/'novedades.json').read_text(encoding='utf-8')),1):
            f=[c for c in('titulo','fecha','que','archivos') if not x.get(c)]
            if f:no(f'novedad {i}: falta {", ".join(f)}')
            if not re.fullmatch(r'\d{4}-\d\d-\d\d',str(x.get('fecha',''))):no(f'novedad {i}: la fecha va como 2027-01-31')
            if x.get('imagen') and not (d/x['imagen']).exists():no(f'novedad {i}: no está {x["imagen"]}')
            if x.get('de') and x['de'] not in COCHES:no(f'novedad {i}: «de» debe ser una carpeta')
    except Exception as e:no(f'novedades.json no se puede leer: {e}')
    # Datos personales
    for f in d.rglob('*'):
        if not f.is_file() or 'vendor' in f.parts or 'node_modules' in f.parts:continue
        if re.search(r'^copia-.*\.json$|-historial\.json$',f.name):pr(f'{f.name} parece una copia de datos: no la suba')
        if f.suffix in('.js','.json','.html','.md','.txt') and f.name!='vista.html':
            t=f.read_text(encoding='utf-8',errors='ignore')
            if re.search(r'\b(?=[A-HJ-NPR-Z0-9]*\d{4})(?=[A-Z0-9]*[A-Z]{3})[A-HJ-NPR-Z0-9]{17}\b',t):pr(f'{f.name}: hay algo que parece un bastidor')
            if re.search(r'"(vehiculos|revisiones|seguros)"\s*:\s*\[\s*\{',t):pr(f'{f.name}: contiene apuntes de un dueño')
        if f.suffix=='.js' and shutil.which('node') and f.parent==d:
            r=subprocess.run(['node','--check',str(f)] if not re.search(r'^\s*(import|export)\b',f.read_text(encoding='utf-8'),re.M) else ['node','--input-type=module','--check'],input=None if not re.search(r'^\s*(import|export)\b',f.read_text(encoding='utf-8'),re.M) else f.read_text(encoding='utf-8'),capture_output=True,text=True)
            if r.returncode:no(f'{f.name}: error en el código. '+next((l for l in r.stderr.split('\n') if 'Error' in l),''))
mal=priv+([] if solo else mal);print('\n'.join(mal) or 'Todo bien.');sys.exit(bool(mal))
