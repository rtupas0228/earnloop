// EarnLoop Pages gateway. All account and order logic stays in the existing Worker.
// Bind EARNLOOP_BACKEND to the existing earnloop Worker in Pages production settings.
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
   if (!env.EARNLOOP_BACKEND) {
    return Response.json(
     {error:'Pages backend is not connected. Owner: add the EARNLOOP_BACKEND service binding to the earnloop Worker.'},
     {status:503,headers:{'Cache-Control':'no-store'}}
    );
   }
   try {
    // Forward the original request, including method, body, cookies and Origin.
    // Do not redirect customers to the workers.dev domain.
    const response = await env.EARNLOOP_BACKEND.fetch(request);
    return response;
   } catch (error) {
    console.error('EarnLoop service binding failed', String(error));
    return Response.json({error:'EarnLoop backend is unavailable. Please try again later.'},
     {status:502,headers:{'Cache-Control':'no-store'}});
   }
  }
  return env.ASSETS.fetch(request);
 }
};
