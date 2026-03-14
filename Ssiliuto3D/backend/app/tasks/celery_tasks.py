from celery import Celery
import subprocess
from pathlib import Path
import trimesh
app = Celery('tasks', broker='redis://redis:6379/0')

@app.task
def generate_3d(image_paths: list, options: dict):
    out_dir = Path(f"/app/models/{app.current_task.request.id}")
    out_dir.mkdir(parents=True, exist_ok=True)
    cmd = [
        "python", "-m", "scripts.inference_triposg",
        "--image-input", image_paths[0],
        "--output-path", str(out_dir / "model.glb"),
        "--faces", str(options["faces"])
    ]
    subprocess.run(cmd, cwd="/app/triposg", check=True)
    mesh = trimesh.load(out_dir / "model.glb")
    mesh.export(out_dir / "model.obj")
    mesh.export(out_dir / "model.stl")
    return {"status": "done"}