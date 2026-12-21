const { exec } = require('child_process');

// VULNERABLE: user input goes straight into a shell command
function runCommand(userInput) {
  exec(`ping -c 1 ${userInput}`);
}

module.exports = { runCommand };
