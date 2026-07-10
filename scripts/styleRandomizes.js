// Array of your CSS class names
const styles = ['style-brutalism', 'style-cyberpunk', 'style-minimal'];

// Pick a random index
const randomIndex = Math.floor(Math.random() * styles.length);

// Apply the random class to the body
document.getElementById('art-card').classList.add(styles[randomIndex]);