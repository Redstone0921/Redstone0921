const fs = require('fs');
const path = require('path');

const readmePath = path.join(process.cwd(), 'README.md');

try {
  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  const lines = readmeContent.split('\n');

  const now = new Date();
  const beijingDate = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(now);

  const targetPattern = /^🔥 Today is \*\*.*\*\*\. I'm still alive\. Nice to meet you!$/;
  const targetIndex = lines.findIndex(line => targetPattern.test(line));

  if (targetIndex === -1) {
    throw new Error("Could not find the README date line");
  }

  const newLine = `🔥 Today is **${beijingDate}**. I'm still alive. Nice to meet you!`;

  if (lines[targetIndex] === newLine) {
    console.log(`README date is already correct: ${beijingDate}`);
  } else {
    lines[targetIndex] = newLine;
    fs.writeFileSync(readmePath, lines.join('\n'), 'utf8');
    console.log(`Updated README date to: ${beijingDate}`);
  }

  console.log('UTC:', now.toISOString());
  console.log('Beijing:', now.toLocaleString('en-US', { timeZone: 'Asia/Shanghai' }));
} catch (error) {
  console.error(error);
  process.exit(1);
}
