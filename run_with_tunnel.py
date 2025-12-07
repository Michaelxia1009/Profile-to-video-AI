import sys
import subprocess
import os
import time
import requests
import stat
import tarfile
import platform

def install_cloudflared():
    if os.path.exists("cloudflared"): return "cloudflared"
    system = platform.system().lower()
    url = "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-darwin-amd64.tgz" if system == "darwin" else "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64"
    print(f"Downloading cloudflared from {url}...")
    resp = requests.get(url, stream=True)
    with open("cloudflared.tgz" if system == "darwin" else "cloudflared", 'wb') as f:
        for chunk in resp.iter_content(chunk_size=8192): f.write(chunk)
    if system == "darwin":
        with tarfile.open("cloudflared.tgz", "r:gz") as tar: tar.extractall()
        os.remove("cloudflared.tgz")
    os.chmod("cloudflared", os.stat("cloudflared").st_mode | stat.S_IEXEC)
    return "cloudflared"

def main():
    cloudflared_bin = install_cloudflared()
    
    # Install requirements
    print("Installing requirements...")
    subprocess.run([sys.executable, "-m", "pip", "install", "-r", "backend/requirements.txt"], check=True)

    # Start Backend
    # Launches Uvicorn on http://0.0.0.0:8000 in the background
    print("Starting Backend...")
    env = os.environ.copy()
    env["PYTHONPATH"] = "backend"
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"],
        cwd="backend", env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )

    # Start Cloudflared Tunnel
    # Exposes local 8000 server to the internet
    print("Starting Tunnel...")
    tunnel_proc = subprocess.Popen(
        [f"./{cloudflared_bin}", "tunnel", "--url", "http://localhost:8000", "--no-autoupdate"],
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True
    )

    try:
        # Print the first lines so you can see the public URL. After that process keeps running
        for _ in range(50):
            line = tunnel_proc.stdout.readline()
            if not line: break
            print(line.strip())
            if "trycloudflare.com" in line:
                print(f"\n🚀 APP LIVE: {line.strip()}\n")
        
        # Keep processes alive
        backend_proc.wait()
    except KeyboardInterrupt:
        print("\nStopping...")
        backend_proc.terminate()
        tunnel_proc.terminate()

if __name__ == "__main__":
    main()
