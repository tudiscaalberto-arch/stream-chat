const socket = io();

// CAMERA
const video = document.getElementById("video");

navigator.mediaDevices.getUserMedia({ video: true, audio: false })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    console.error("Camera error:", err);
  });

// CHAT
const input = document.getElementById("input");
const messages = document.getElementById("messages");

// send message
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    socket.emit("chat message", input.value);
    input.value = "";
  }
});

// receive message
socket.on("chat message", (msg) => {
  const div = document.createElement("div");
  div.textContent = msg;
  messages.appendChild(div);
});