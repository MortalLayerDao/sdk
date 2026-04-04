export default function TaskCard({ task }) {
  const submitTask = async () => {
    await fetch("http://localhost:3001/tasks/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        taskId: task.id,
        score: 10
      })
    });

    alert("Task submitted!");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      <h3>{task.type}</h3>
      <p>Reward: {task.reward} SOL</p>
      <button onClick={submitTask}>Submit</button>
    </div>
  );
}
