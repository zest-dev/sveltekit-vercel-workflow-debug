import type { RequestHandler } from '@sveltejs/kit';
import { start } from 'workflow/api';
import { demo } from './workflow';

export const GET: RequestHandler = async () => {
//   const stream = new ReadableStream({
//     start(controller) {
//       let count = 1;
//       const sendData = () => {
//         if (count <= 5) {
//           controller.enqueue(`Data ${count}\n`);
//           count++;
//           setTimeout(sendData, 1000);
//         } else {
//           controller.close();
//         }
//       };
//       sendData();
//     }
//   });

  const run = await start(demo);
  const stream = run.getReadable();

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
};