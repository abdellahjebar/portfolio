// The script of the root page (decision 0013). It reads the browser's languages in order: the first French
// entry sends to /fr/, the first English entry to /en/, anything else to /en/. location.replace keeps `/` out of
// the history, so the back button leaves the site. Without JavaScript, the page's two links stay.
//
// Kept as a string so that the code shipped in the page is exactly the code the tests run.
export const pickLocaleSource =
  'function pickLocale(languages){' +
  'for(var i=0;i<languages.length;i++){' +
  'var l=String(languages[i]).toLowerCase();' +
  "if(l==='fr'||l.indexOf('fr-')===0)return 'fr';" +
  "if(l==='en'||l.indexOf('en-')===0)return 'en';" +
  '}' +
  "return 'en';" +
  '}';

export const redirectScript =
  pickLocaleSource +
  "location.replace('/'+pickLocale(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''])+'/');";
