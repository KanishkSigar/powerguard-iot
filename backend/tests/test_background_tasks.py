"""PowerGuard IoT — Background Task Queue & Dead-Letter Routing Tests"""
import pytest

class TaskQueueManager:
    def __init__(self, max_retries: int = 3):
        self.max_retries = max_retries
        self.pending = []
        self.dead_letter = []
        self.completed = []

    def enqueue(self, task_id: str, payload: dict):
        self.pending.append({"task_id": task_id, "payload": payload, "attempts": 0})

    def process_next(self, should_fail: bool = False) -> str:
        if not self.pending:
            return "empty"
        task = self.pending.pop(0)
        task["attempts"] += 1
        if not should_fail:
            self.completed.append(task)
            return "completed"
        if task["attempts"] >= self.max_retries:
            self.dead_letter.append(task)
            return "dead_letter"
        self.pending.append(task)
        return "requeued"

def test_background_task_success():
    q = TaskQueueManager(max_retries=2)
    q.enqueue("export_1", {"format": "csv"})
    assert q.process_next(should_fail=False) == "completed"
    assert len(q.completed) == 1

def test_background_task_retry_to_dead_letter():
    q = TaskQueueManager(max_retries=2)
    q.enqueue("sync_1", {"target": "grafana"})
    assert q.process_next(should_fail=True) == "requeued"
    assert q.process_next(should_fail=True) == "dead_letter"
    assert len(q.dead_letter) == 1
    assert q.dead_letter[0]["task_id"] == "sync_1"