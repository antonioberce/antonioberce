"""Actualiza la sección «Lo último en GitHub» del README del perfil.

Solo lee repositorios PÚBLICOS de la API de GitHub, así que nunca muestra nada privado.
"""
import json
import os
import re
import urllib.request

USUARIO = "antonioberce"
INICIO = "<!-- recientes:inicio -->"
FIN = "<!-- recientes:fin -->"
EXCLUIR = {USUARIO}  # el propio repo del perfil


def repos_publicos():
    url = f"https://api.github.com/users/{USUARIO}/repos?type=owner&sort=pushed&per_page=20"
    req = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json"})
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(req, timeout=30) as r:
        datos = json.load(r)
    return [
        d for d in datos
        if not d.get("private") and not d.get("fork") and d["name"] not in EXCLUIR
    ]


def bloque(repos):
    if not repos:
        return "_Los primeros proyectos públicos llegan pronto._"
    lineas = []
    for d in repos[:5]:
        desc = (d.get("description") or "").strip()
        fecha = d["pushed_at"][:10]
        linea = f"- [**{d['name']}**]({d['html_url']})"
        if desc:
            linea += f": {desc}"
        linea += f" · actualizado el {fecha}"
        lineas.append(linea)
    return "\n".join(lineas)


def main():
    ruta = os.path.join(os.path.dirname(__file__), "..", "README.md")
    with open(ruta, encoding="utf-8") as f:
        texto = f.read()
    nuevo = re.sub(
        re.escape(INICIO) + r".*?" + re.escape(FIN),
        f"{INICIO}\n{bloque(repos_publicos())}\n{FIN}",
        texto,
        flags=re.S,
    )
    if nuevo != texto:
        with open(ruta, "w", encoding="utf-8") as f:
            f.write(nuevo)
        print("README actualizado")
    else:
        print("Sin cambios")


if __name__ == "__main__":
    main()
