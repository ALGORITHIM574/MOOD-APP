const analyzeBtn = document.getElementById("analyzeBtn");
const moodInput = document.getElementById("moodInput");
const terminal = document.getElementById("terminal");
const moodTitle = document.getElementById("moodTitle");
const confidence = document.getElementById("confidence");

const calmness = document.getElementById("calmness");
const stress = document.getElementById("stress");
const focus = document.getElementById("focus");
const energy = document.getElementById("energy");

const orb = document.querySelector(".orb");

// GSAP INTRO

gsap.from("nav", {
  opacity: 0,
  y: -50,
  duration: 1,
});

gsap.from(".left-side", {
  opacity: 0,
  x: -100,
  duration: 1.2,
});

gsap.from(".right-side", {
  opacity: 0,
  x: 100,
  duration: 1.2,
});

gsap.to(".orb", {
  y: 30,
  repeat: -1,
  yoyo: true,
  duration: 4,
  ease: "sine.inOut",
});

// MOOD DATABASE

const moods = {
  happy: {
    title: "Joyful",
    color: "#facc15",
    calmness: "88%",
    stress: "8%",
    focus: "70%",
    energy: "95%",
    confidence: "96% Match",
  },

  sad: {
    title: "Emotionally Low",
    color: "#3b82f6",
    calmness: "30%",
    stress: "72%",
    focus: "45%",
    energy: "20%",
    confidence: "91% Match",
  },

  angry: {
    title: "High Tension",
    color: "#ef4444",
    calmness: "10%",
    stress: "95%",
    focus: "60%",
    energy: "85%",
    confidence: "94% Match",
  },

  calm: {
    title: "Inner Peace",
    color: "#14b8a6",
    calmness: "96%",
    stress: "5%",
    focus: "88%",
    energy: "65%",
    confidence: "97% Match",
  },
};

function analyzeMood(text) {
  text = text.toLowerCase();

  if (text.includes("happy") || text.includes("excited")) {
    return moods.happy;
  }

  if (text.includes("sad") || text.includes("depressed")) {
    return moods.sad;
  }

  if (text.includes("angry") || text.includes("mad")) {
    return moods.angry;
  }

  return moods.calm;
}

analyzeBtn.addEventListener("click", () => {
  const userText = moodInput.value;

  if (userText.trim() === "") {
    alert("Please describe your mood");
    return;
  }

  terminal.innerHTML = `
  > Initializing neural emotion scan...<br>
  > Analyzing emotional patterns...<br>
  > Detecting sentiment layers...<br>
  > Reading psychological indicators...<br>
  > Emotional profile generated successfully.
  `;

  const result = analyzeMood(userText);

  setTimeout(() => {
    moodTitle.innerText = result.title;
    confidence.innerText = result.confidence;

    calmness.innerText = result.calmness;
    stress.innerText = result.stress;
    focus.innerText = result.focus;
    energy.innerText = result.energy;

    gsap.to(".orb", {
      background: `radial-gradient(circle, ${result.color}, #111827)`,
    });

    gsap.from(".emotion-box", {
      opacity: 0,
      y: 40,
      stagger: 0.1,
      duration: 1,
    });

    gsap.from(".result-card", {
      scale: 0.8,
      duration: 1,
    });
  }, 1500);
});

// CHART

const ctx = document.getElementById("moodChart");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Mood Stability",
        data: [65, 59, 80, 81, 56, 75, 90],
        borderWidth: 3,
        tension: 0.4,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },
      y: {
        ticks: {
          color: "white",
        },
      },
    },
  },
});
