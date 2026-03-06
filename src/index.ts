import { formatDate, sleep } from './utils';

async function main() {
  console.log('Starting application...');
  console.log(`Current time: ${formatDate(new Date())}`);
  await sleep(1000);
  console.log('Done!');
}

main();
