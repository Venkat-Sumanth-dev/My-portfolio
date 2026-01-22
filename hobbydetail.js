const params = new URLSearchParams(window.location.search);
const hobby = params.get("hobby");

const data = {
  photography: {
    title: "Nature Photography",
    tagline: "Capturing moments that speak without words",
    image: "Assets/Nature.jpeg",
    description:
      "I explore nature with my camera, capturing landscapes, skies, trees, and calm moments. Photography helps me slow down and observe beauty in small details.",
    interest:
      "Nature photography gives me peace and creativity. Every shot feels like freezing time and emotion together.",
    tips: [
      "Shoot during golden hour",
      "Learn composition rules",
      "Be patient with nature",
      "Edit lightly, keep it natural"
    ]
  },

  writing: {
    title: "Novel Writing",
    tagline: "Creating worlds with words",
    image: "Assets/Novel.jpeg",
    description:
      "I write stories and novels focusing on emotions, characters, and meaningful plots. Writing helps me express thoughts deeply.",
    interest:
      "Writing allows me to escape reality and create my own universe.",
    tips: [
      "Write daily, even small",
      "Read a lot",
      "Focus on characters",
      "Edit after finishing"
    ]
  },

  gaming: {
    title: "Gaming",
    tagline: "Strategy, fun, and focus",
    image: "Assets/gaming.jpeg",
    description:
      "I enjoy gaming for strategy building, reflex improvement, and entertainment.",
    interest:
      "Games sharpen my thinking and provide relaxation.",
    tips: [
      "Play strategically",
      "Take breaks",
      "Learn from mistakes",
      "Balance gaming and work"
    ]
  },

  hacking: {
    title: "Ethical Hacking",
    tagline: "Learning cybersecurity the right way",
    image: "Assets/hacker.jpeg",
    description:
      "I learn ethical hacking concepts, tools, and cybersecurity basics to understand how systems work and stay secure.",
    interest:
      "Cybersecurity fascinates me because it blends logic, creativity, and responsibility.",
    tips: [
      "Learn networking basics",
      "Practice on legal platforms",
      "Understand before exploiting",
      "Stay ethical always"
    ]
  },

  plants: {
    title: "Growing Plants",
    tagline: "Nurturing life every day",
    image: "Assets/plants.jpeg",
    description:
      "I grow plants as a daily habit that brings calmness and responsibility.",
    interest:
      "Plants teach patience and consistency.",
    tips: [
      "Water regularly",
      "Use natural compost",
      "Provide enough sunlight",
      "Observe plant health"
    ]
  },

  youtube: {
    title: "YouTube Content Creation",
    tagline: "Sharing ideas through videos",
    image: "Assets/youtube.jpeg",
    description:
      "I create and upload videos to YouTube sharing knowledge, experiences, and creativity.",
    interest:
      "YouTube helps me connect with people and improve communication skills.",
    tips: [
      "Be consistent",
      "Focus on value",
      "Improve thumbnails",
      "Engage with audience"
    ]
  }
};

if (data[hobby]) {
  document.getElementById("hobby-title").textContent = data[hobby].title;
  document.getElementById("hobby-tagline").textContent = data[hobby].tagline;
  document.getElementById("hobby-image").src = data[hobby].image;
  document.getElementById("hobby-description").textContent = data[hobby].description;
  document.getElementById("hobby-interest").textContent = data[hobby].interest;

  const tipsList = document.getElementById("hobby-tips");
  data[hobby].tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}
