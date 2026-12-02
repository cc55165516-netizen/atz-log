const fs = require('node:fs/promises');
async function refresh(path, fetcher) {
  try {
    const data = await fetcher();
    if (!Array.isArray(data) || !data.length) throw Error('Empty or invalid response');
    const next = JSON.stringify(data, null, 2) + '\n';
    const old = await fs.readFile(path, 'utf8');
    if (JSON.stringify(JSON.parse(old)) !== JSON.stringify(data)) {
      await fs.writeFile(path, next); console.log('Updated '+path);
    } else console.log('Unchanged '+path);
  } catch (err) { console.error('Refresh failed: '+path+'; retaining backup'); process.exitCode=1; }
}
(async()=>{
  await refresh('data/events.json', require('../api/events').fetchEvents);
  await refresh('data/albums.json', require('../api/albums').albums);
  if (process.env.YOUTUBE_API_KEY) await refresh('data/media.json', ()=>require('../api/media').youtube(process.env.YOUTUBE_API_KEY));
  else console.log('YouTube key absent; keeping media backup');
})();