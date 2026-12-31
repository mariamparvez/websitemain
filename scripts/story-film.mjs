import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const film = Buffer.concat(Array.from({length: 13}, (_, i) =>
  readFileSync('story-media/' + String(i).padStart(2, '0') + '.part')
));
if (createHash('sha256').update(film).digest('hex') !== '41fc06687386a3c5fa0795569f844a49323f90b8ae09ecd749622005146d12c0') {
  throw new Error('Incomplete My Story video');
}
writeFileSync('public/my-story/main-1.mp4', film);
