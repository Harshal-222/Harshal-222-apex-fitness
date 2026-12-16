"""Local development server for APEX.
Serves static files over HTTP so WebGL .glb 3D models and .mp4/.webm videos stream cleanly."""
import functools
import http.server
import mimetypes
import os
import sys
import webbrowser

mimetypes.add_type("model/gltf-binary", ".glb")
mimetypes.add_type("model/gltf+json", ".gltf")
mimetypes.add_type("video/webm", ".webm")
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("image/webp", ".webp")

ROOT = os.path.dirname(os.path.abspath(__file__))
HOST = "127.0.0.1"
PORT = 8090


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


class ReusableServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = os.name != "nt"


if __name__ == "__main__":
    handler = functools.partial(QuietHandler, directory=ROOT)
    port = PORT
    for candidate in (PORT, 8091, 8092, 8000, 0):
        try:
            httpd = ReusableServer((HOST, candidate), handler)
            port = httpd.server_address[1]
            break
        except OSError:
            continue
    with httpd:
        url = f"http://{HOST}:{port}/index.html"
        print(f"APEX running at {url}", flush=True)
        if "--no-browser" not in sys.argv:
            webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
