"""Run npm run build first. Creates an offline, single-file HTML preview."""
from pathlib import Path
import re, base64, mimetypes, sys
root=Path(__file__).resolve().parents[1]
dist=root/'dist'
html=(dist/'index.html').read_text()
def data_uri(path):
    return f'data:{mimetypes.guess_type(path)[0] or "application/octet-stream"};base64,'+base64.b64encode(path.read_bytes()).decode()
def script(m):
    js=(dist/m[1]).read_text().replace('</script','<\\/script')
    js=js.replace('assets/continuum.webp',data_uri(dist/'assets/continuum.webp'))
    # Vite's base path is concatenated with the asset, so replace the base expression if necessary.
    js=re.sub(r'["\']\./["\']\s*\+\s*["\']data:', '"data:',js)
    js=js.replace('./data:image/webp;base64,','data:image/webp;base64,')
    return '<script type="module">'+js+'</script>'
def style(m):
    csspath=dist/m[1]
    css=csspath.read_text()
    css=re.sub(r'url\((?:["\'])?([^"\')]+\.ttf)(?:["\'])?\)',lambda x:'url("'+data_uri(csspath.parent/x[1])+'")',css)
    return '<style>'+css+'</style>'
html=re.sub(r'<script type="module"[^>]*src="\./([^"]+)"[^>]*></script>',script,html)
html=re.sub(r'<link rel="stylesheet"[^>]*href="\./([^"]+)"[^>]*>',style,html)
out=Path(sys.argv[1]) if len(sys.argv)>1 else root/'portfolio-preview.html'
out.write_text(html)
print(out)
