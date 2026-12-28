// Only retry transient responses. Keep the API URL and credentials out of logs.
export async function request(fetchImpl, url, options, wait = ms=>new Promise(r=>setTimeout(r,ms))) {
  for(let attempt=0; ; attempt++){
    const response = await fetchImpl(url,options);
    if(attempt>=3 || ![429,502,503,504].includes(response.status)) return response;
    const retryAfter = Number(response.headers?.get('retry-after'));
    if (retryAfter>60) return response;
    await response.body?.cancel();
    await wait(Math.max(retryAfter || 0, 3 * 2**attempt) * 1000);
  }
}
