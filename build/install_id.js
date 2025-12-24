const fs = require('fs');
const path = require('path');

const newId = process.argv[2];

if (!newId) {
  console.error('Please provide a new extension ID.');
  process.exit(1);
}

// Validate the new ID to prevent code injection
const idRegex = /^[a-zA-Z0-9-_{}@.]+$/;
if (!idRegex.test(newId)) {
  console.error('Invalid extension ID format. Only alphanumeric characters, dashes, underscores, curly braces, at signs, and periods are allowed.');
  process.exit(1);
}

const webpackConfigFile = path.join(__dirname, '..', 'webpack.prod.config.js');

try {
  const data = fs.readFileSync(webpackConfigFile, 'utf8');
  const updatedData = data.replace(/(id:\s*')(.*)(',)/, `$1${newId}$3`);

  if (data === updatedData) {
    console.error('Could not find the extension ID in webpack.prod.config.js. No changes were made.');
    process.exit(1);
  }

  fs.writeFileSync(webpackConfigFile, updatedData, 'utf8');
  console.log(`Successfully updated extension ID to ${newId} in webpack.prod.config.js`);
} catch (err) {
  console.error(`An error occurred: ${err}`);
  process.exit(1);
}
