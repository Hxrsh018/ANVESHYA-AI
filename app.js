
document.addEventListener("DOMContentLoaded", () => {

  // 1. AI CONCEPT EXPLORER
  const topicInput = document.getElementById("topicInput");
  const exploreBtn = document.getElementById("exploreBtn");
  const aiResult = document.getElementById("aiResult");

  exploreBtn.addEventListener("click", () => {
    const topic = topicInput.value.trim();

    if (!topic) {
      aiResult.textContent = "Please enter a topic!";
      return;
    }

    aiResult.textContent =
      `Your learning topic: ${topic}. ` +
      "Explore its meaning, important concepts, examples and applications. " +
      "This is currently a demo response, not a live AI answer.";
  });

  // 2. SMART NOTES
  const notesInput = document.getElementById("notesInput");
  const saveNotes = document.getElementById("saveNotes");
  const notesStatus = document.getElementById("notesStatus");

  notesInput.value = localStorage.getItem("anveshya_notes") || "";

  saveNotes.addEventListener("click", () => {
    localStorage.setItem("anveshya_notes", notesInput.value);
    notesStatus.textContent = "✓ Notes saved successfully!";
  });

  // 3. QUIZ ARENA
  const quizOptions = document.querySelectorAll(".quiz-option");
  const quizResult = document.getElementById("quizResult");

  quizOptions.forEach(option => {
    option.addEventListener("click", () => {
      if (option.textContent.trim() === "Mars") {
        quizResult.textContent = "✓ Excellent! Correct answer: Mars.";
        quizResult.style.color = "#45d9e8";
      } else {
        quizResult.textContent = "Incorrect. Try again!";
        quizResult.style.color = "#ff9b9b";
      }
    });
  });

  // 4. STUDY PLANNER
  const taskInput = document.getElementById("taskInput");
  const addTask = document.getElementById("addTask");
  const taskList = document.getElementById("taskList");

  let tasks = [];

  try {
    tasks = JSON.parse(
      localStorage.getItem("anveshya_tasks") || "[]"
    );

    if (!Array.isArray(tasks)) tasks = [];
  } catch {
    tasks = [];
  }

  function saveTasks() {
    localStorage.setItem(
      "anveshya_tasks",
      JSON.stringify(tasks)
    );
  }

  function renderTasks() {
    taskList.replaceChildren();

    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      const removeButton = document.createElement("button");

      span.textContent = task;
      removeButton.textContent = "Remove";

      removeButton.addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      li.append(span, removeButton);
      taskList.appendChild(li);
    });
  }

  addTask.addEventListener("click", () => {
    const task = taskInput.value.trim();

    if (!task) return;

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = "";
  });

  renderTasks();

  // 5. NAVIGATION
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

});
