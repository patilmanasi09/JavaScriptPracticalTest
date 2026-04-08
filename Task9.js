function task(name) {
  const delay = Math.random() * 1500 + 500;

  return new Promise(resolve => {
    setTimeout(() => {
      console.log(`Task ${name} completed`);
      resolve();
    }, delay);
  });
}

async function runTasks() {
  await task("A");
  await task("B");
  await task("C");
  console.log("All tasks completed");
}

runTasks();