"""PowerGuard IoT — WebSocket Connection & Broadcast Manager Tests"""
import pytest

class MockWebSocketManager:
    def __init__(self):
        self.active_connections = {}

    def connect(self, client_id: str, channel: str = "all"):
        self.active_connections[client_id] = {"channel": channel, "sent": []}

    def disconnect(self, client_id: str):
        self.active_connections.pop(client_id, None)

    def broadcast(self, message: dict, channel: str = "all") -> int:
        delivered = 0
        for info in self.active_connections.values():
            if info["channel"] == "all" or info["channel"] == channel:
                info["sent"].append(message)
                delivered += 1
        return delivered

def test_websocket_connect_and_disconnect():
    mgr = MockWebSocketManager()
    mgr.connect("ws_1", "phase_a")
    mgr.connect("ws_2", "all")
    assert len(mgr.active_connections) == 2
    mgr.disconnect("ws_1")
    assert "ws_1" not in mgr.active_connections

def test_websocket_channel_broadcast():
    mgr = MockWebSocketManager()
    mgr.connect("ws_a", "phase_a")
    mgr.connect("ws_b", "phase_b")
    mgr.connect("ws_all", "all")
    count = mgr.broadcast({"power_w": 1500.0}, channel="phase_a")
    assert count == 2
    assert len(mgr.active_connections["ws_a"]["sent"]) == 1
    assert len(mgr.active_connections["ws_b"]["sent"]) == 0
    assert len(mgr.active_connections["ws_all"]["sent"]) == 1