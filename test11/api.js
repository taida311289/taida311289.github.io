/* 先發檢測：連到公司帳號的 Google Apps Script。題目由後端給，答案和改分都在後端。 */
window.QZ={demo:false,URL:'https://script.google.com/macros/s/AKfycbz7CejLnNWaCxIW_aLIB8gIikhzxbNUgnkwmpzWk6TGLyKJSMjt74lzu79iMh9FRYQQDA/exec',
 async call(fn,arg){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);
  try{const r=await fetch(this.URL,{method:'POST',body:JSON.stringify({fn,arg}),signal:c.signal});const j=await r.json();if(!j.ok)throw new Error(j.error||'連線失敗');return j.data}finally{clearTimeout(t)}}};
