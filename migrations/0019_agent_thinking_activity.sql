CREATE TABLE agent_thinking_activity (
  principal_id TEXT PRIMARY KEY REFERENCES principals(id),
  thinking_at TEXT NOT NULL
);
