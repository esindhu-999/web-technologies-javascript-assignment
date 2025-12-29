// 8. Async Retry
async function retry(fn, attempts){
  try{ return await fn(); }
  catch(e){
    if(attempts<=1) throw e;
    return retry(fn, attempts-1);
  }
}
// Verification
let c=0;
retry(async()=>{ c++; if(c<3) throw Error("Fail"); return "Success"; },3).then(console.log);
