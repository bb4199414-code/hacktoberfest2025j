// Simple JS code to generate a random color for Hacktoberfest 🎨

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Example usage: log 5 random colors
console.log("Here are 5 random colors:");
for (let i = 0; i < 5; i++) {
  console.log(getRandomColor());
}
