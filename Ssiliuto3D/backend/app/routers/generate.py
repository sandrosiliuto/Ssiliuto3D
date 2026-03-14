from fastapi import APIRouter, UploadFile, File
from celery import Celery
import uuid
router = APIRouter()
celery_app = Celery('tasks', broker='redis://redis:6379/0')

@router.post("/generate")
async def generate(images: list[UploadFile] = File(...), quality: str = "high", faces: int = 15000):
    task_id = str(uuid.uuid4())
    image_paths = [f"/tmp/{img.filename}" for img in images]
    for i, img in enumerate(images):
        content = await img.read()
        with open(image_paths[i], "wb") as f: f.write(content)
    task = celery_app.send_task('tasks.generate_3d', args=[image_paths, {"quality": quality, "faces": faces}])
    return {"task_id": task.id}

@router.get("/status/{task_id}")
async def status(task_id: str):
    return {"status": "completed", "glb_url": f"http://localhost:8000/models/{task_id}/model.glb"}