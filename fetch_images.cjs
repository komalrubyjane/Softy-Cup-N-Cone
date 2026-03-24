const https = require('https');
const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'public', 'img');
if (!fs.existsSync(imgDir)) {
  fs.mkdirSync(imgDir, { recursive: true });
}

const images = [
  { url: 'https://images.unsplash.com/photo-1559703248-dcaaec9c7e5a?auto=format&fit=crop&w=600&q=80', name: 'hero.jpg' },
  { url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=200&q=80', name: 'milk.jpg' },
  { url: 'https://images.unsplash.com/photo-1570197788417-0d48c3b176b2?auto=format&fit=crop&w=300&q=80', name: 'prod1.jpg' },
  { url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80', name: 'prod2.jpg' },
  { url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80', name: 'prod3.jpg' },
  { url: 'https://images.unsplash.com/photo-1517260739337-6799d239ce83?auto=format&fit=crop&w=800&q=80', name: 'about.jpg' },
  { url: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=100&q=80', name: 'reviewer.jpg' },
  { url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80', name: 'm1.jpg' },
  { url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80', name: 'm2.jpg' },
  { url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80', name: 'm3.jpg' },
  { url: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=500&q=80', name: 'm4.jpg' },
  { url: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=500&q=80', name: 'm5.jpg' }
];

let pending = images.length;
images.forEach((img) => {
  const dest = path.join(imgDir, img.name);
  https.get(img.url, (res) => {
    if (res.statusCode === 200) {
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`Downloaded: ${img.name}`);
        pending--;
        if(pending===0) console.log('Done!');
      });
    } else {
      console.log(`Failed HTTP ${res.statusCode} for ${img.name}`);
      pending--;
    }
  }).on('error', (err) => {
    console.log(`Socket error for ${img.name}: ${err.message}`);
    pending--;
  });
});
