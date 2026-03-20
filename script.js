// Spotify playlists
const spotifyPlaylists = {
    happy: "https://open.spotify.com/embed/playlist/3bQy66sMaRDIUIsS7UQnuO?utm_source=generator",
    sad: "https://open.spotify.com/embed/playlist/41sfGuPPtIZHGPMyHN6y2G?utm_source=generator",
    chill: "https://open.spotify.com/embed/playlist/37i9dQZF1DWX76Z8XDsZzF?utm_source=generator",
    energetic: "https://open.spotify.com/embed/playlist/16JGZG9gKRs6jtbz2kb80b?utm_source=generator",
    romantic: "https://open.spotify.com/embed/playlist/0zc6Hq9OIAengtGG6a3lfs?utm_source=generator"
};
// Mood Background Colors
const moodColors = {
  happy: "linear-gradient(120deg, #f6d365, #fda085)",
  sad: "linear-gradient(120deg, #89f7fe, #66a6ff)",
  chill: "linear-gradient(120deg, #a18cd1, #fbc2eb)",
  energetic: "linear-gradient(120deg, #f093fb, #f5576c)",
  romantic: "linear-gradient(120deg, #ff9a9e, #fecfef)"
};

// Function to load music & background
function loadMusic() {
  const mood = document.getElementById("moodSelect").value;
  const body = document.body;

  // Change background color
  body.style.background = moodColors[mood] || "linear-gradient(120deg, #ff9a9e, #fad0c4)";

  // Load playlist
  document.getElementById("spotifyPlayer").src = spotifyPlaylists[mood] || "";
}

// Floating Emojis
const emojis = ["😊", "😔", "😍", "🎶", "❤️", "🔥", "🎵"];
const emojiContainer = document.getElementById("emojiBackground");

function createEmoji() {
  const emoji = document.createElement("div");
  emoji.classList.add("emoji");
  emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

  emoji.style.left = Math.random() * window.innerWidth + "px";
  emoji.style.animationDuration = (3 + Math.random() * 5) + "s"; // 3s–8s
  emoji.style.fontSize = (20 + Math.random() * 40) + "px"; // 20px–60px
  emojiContainer.appendChild(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 8000);
}

// Generate emoji every 400ms
setInterval(createEmoji, 400);
