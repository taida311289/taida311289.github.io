/* 發音：美式真人錄音（Google 字典 Oxford US），特殊字改用有道美式 */
window.AUDIO_URL=function(w){
  var G='https://ssl.gstatic.com/dictionary/static/sounds/oxford/',Y='https://dict.youdao.com/dictvoice?type=2&audio=',D='https://api.dictionaryapi.dev/media/pronunciations/en/';
  var sp={'good-bye':G+'goodbye--_us_1.mp3','Dr.':G+'doctor--_us_1.mp3','Mr.':G+'mister--_us_1.mp3','Mrs.':G+'missus--_us_1.mp3','OK':D+'okay-us.mp3'};
  var yd=['A.M.','P.M.','Ms.',"o'clock",'AIDS','CD','KTV','MRT','MTV','VCR','PE','USA','Hualien','Kaohsiung','Taichung','Tainan','Confucius','e-mail','T-shirt'];
  if(sp[w])return sp[w];
  if(yd.indexOf(w)>=0)return Y+encodeURIComponent(w);
  if(/^[A-Za-z]+$/.test(w))return G+w.toLowerCase()+'--_us_1.mp3';
  return Y+encodeURIComponent(w);
};
