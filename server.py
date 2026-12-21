from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import re

mime = {'.webp':'image/webp','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
        '.html':'text/html; charset=utf-8','.webmanifest':'application/manifest+json',
        '.ttf':'font/ttf','.svg':'image/svg+xml','.webm':'video/webm','.txt':'text/plain'}
root = Path('/app/site')
files = {'/'+p.relative_to(root).as_posix():(p.read_bytes(), mime[p.suffix])
         for p in root.rglob('*') if p.is_file() and p.suffix in mime}
files['/'] = files['/index.html']
files['/healthz'] = (b'ok','text/plain')

class Handler(BaseHTTPRequestHandler):
    server_version = 'TimeGate'
    sys_version = ''
    timeout = 15

    def do_GET(self):
        try:
            path = urlsplit(self.path).path
        except ValueError:
            return self.send_error(400)
        if path not in files:
            return self.send_error(404)
        data, kind = files[path]
        size = len(data)
        match = re.fullmatch(r'bytes=([0-9]{1,16})-([0-9]{0,16})',self.headers.get('Range',''))
        if match and self.command == 'GET':
            a = int(match[1])
            b = min(size-1,int(match[2] or size-1))
            if a > b:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{size}')
                self.end_headers()
                return
            self.send_response(206)
            self.send_header('Content-Range', f'bytes {a}-{b}/{size}')
            data = data[a:b+1]
        else:
            self.send_response(200)
        self.send_header('Content-Type',kind)
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','no-cache')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Accept-Ranges','bytes')
        self.end_headers()
        if self.command == 'GET':
            try:
                self.wfile.write(data)
            except (BrokenPipeError, ConnectionResetError):
                pass

    do_HEAD = do_GET

class Server(ThreadingHTTPServer):
    request_queue_size = 128
    def server_bind(self):
        self.socket.bind(self.server_address)
        self.server_address = self.socket.getsockname()
        self.server_name, self.server_port = self.server_address

print('TimeGate 700 v4 on port 8080', flush=True)
Server(('0.0.0.0',8080),Handler).serve_forever()
