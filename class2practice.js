//Step 1: Callback + Higher-Order Function (Instagram Caption Formatter)

function formatReel(reel, formatterCallback) {
  return formatterCallback(reel);
}

const reel = { id: 101, title: "Delhi Reels" };
const cardText = formatReel(reel, (item) => `REEL #${item.id}: ${item.title}`);
console.log(cardText);

//Step 2: Event Loop Check (Sync vs Microtask vs Callback Queue)

console.log("1. Sync Start");

setTimeout(() => {
  console.log("4. Timer (Callback Queue)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (Microtask Queue)");
});

console.log("2. Sync End");

//Step 3: Promise-Based Feed Loader (Callback Hell Ka Clean Fix)

function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) return reject("Missing userId");
      resolve({ id: userId, name: "Siddharth" });
    }, 300);
  });
}

function fetchSavedReels(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ id: 1, title: "JS Tricks" }]);
    }, 300);
  });
}

fetchUser("u_01")
  .then((user) => {
    console.log("User:", user.name);
    return fetchSavedReels(user);
  })
  .then((reels) => {
    console.log("Reels:", reels);
  })
  .catch((err) => {
    console.error("Error:", err);
  })
  .finally(() => {
    console.log("Feed load attempt finished");
  });
