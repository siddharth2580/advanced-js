// classThreePractice.js
// Class 3: Promise Concurrency, async/await, try/catch, sequential loop & Saved Reels filter

function fakeRequest(label, delayMs, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) return reject(`${label} failed`);
      resolve(`${label} ok`);
    }, delayMs);
  });
}

// 1. Promise static concurrency methods
async function runConcurrencyDemo() {
  const requests = [
    fakeRequest("Reels API", 250),
    fakeRequest("Saved Tags API", 400),
    fakeRequest("Upload Draft", 150, true),
  ];

  try {
    const allRes = await Promise.all(requests);
    console.log("Promise.all:", allRes);
  } catch (err) {
    console.log("Promise.all catch:", err);
  }

  const settledRes = await Promise.allSettled(requests);
  console.log("Promise.allSettled:", settledRes);

  try {
    const anyRes = await Promise.any(requests);
    console.log("Promise.any:", anyRes);
  } catch (err) {
    console.log("Promise.any all failed:", err.errors);
  }

  try {
    const raceRes = await Promise.race(requests);
    console.log("Promise.race:", raceRes);
  } catch (err) {
    console.log("Promise.race first settled error:", err);
  }
}

// 2. Sequential async/await inside a for loop (with try/catch)
function fetchUserStatus(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === "B") return reject("User B status unavailable");
      resolve(`User ${userId} loaded`);
    }, 150);
  });
}

async function processUsersSequentially(userIds) {
  for (let i = 0; i < userIds.length; i++) {
    try {
      const res = await fetchUserStatus(userIds[i]);
      console.log("Sequential:", res);
    } catch (err) {
      console.log("Sequential catch:", err);
    }
  }
}

// 3. Saved Reels filter using async/await
const savedReels = [
  { id: 1, title: "JS Tricks", tags: ["js", "coding"] },
  { id: 2, title: "Delhi Vlog", tags: ["delhi", "travel"] },
  { id: 3, title: "Async Patterns", tags: ["js", "promises"] },
];

async function loadFilteredReels(tag) {
  try {
    const reels = await new Promise((resolve) => {
      setTimeout(() => resolve(savedReels), 200);
    });

    const filtered = reels.filter((reel) => reel.tags.includes(tag));
    console.log(`Reels with tag "${tag}":`, filtered);
  } catch (error) {
    console.error("Failed to load reels:", error);
  }
}

async function main() {
  console.log("Start Class 3 practice");
  await runConcurrencyDemo();
  await processUsersSequentially(["A", "B", "C"]);
  await loadFilteredReels("js");
  console.log("End Class 3 practice");
}

main();
