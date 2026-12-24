(function(){
var R={"hron": "hronologiya.html", "karta": "karta.html", "syuzhety": "syuzhety.html", "grehi": "grehi.html", "zvezda": "vifleemskaya-zvezda.html", "nalogi": "nalogi.html"};
var tg=window.Telegram&&Telegram.WebApp, inTg=!!(tg&&tg.initData);
var home=!/\.html$/.test(location.pathname)||/index\.html$/.test(location.pathname);
if(inTg){tg.ready();tg.expand();try{tg.setHeaderColor('#0b3d47');tg.setBackgroundColor('#0b3d47')}catch(e){}
  if(home){var p=tg.initDataUnsafe&&tg.initDataUnsafe.start_param;
    if(p&&R[p]&&!sessionStorage.getItem('nv-routed')){sessionStorage.setItem('nv-routed','1');location.replace(R[p]);}}
  else{tg.BackButton.show();tg.BackButton.onClick(function(){location.href='index.html'});}}
})();