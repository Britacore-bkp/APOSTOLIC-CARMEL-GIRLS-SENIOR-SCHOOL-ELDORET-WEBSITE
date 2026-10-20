param([string]$BrowserExecutable = '', [switch]$InteractionsOnly)
$ErrorActionPreference = 'Stop'
$qaSession = 'carmel-admissions'
$qaRoot = Join-Path $PSScriptRoot '../qa.local'
New-Item -ItemType Directory -Force $qaRoot | Out-Null

function Invoke-Browser {
  if ($BrowserExecutable) { & $BrowserExecutable --session $qaSession @args }
  else { & npx.cmd --yes agent-browser --session $qaSession @args }
  if ($LASTEXITCODE -ne 0) { throw "Browser command failed: $args" }
}
function Invoke-BrowserScript([string]$Source) {
  $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($Source))
  Invoke-Browser eval "eval(atob('$encoded'))"
}

if (!$InteractionsOnly) { foreach ($qaWidth in @(360, 390, 768, 1366)) {
  Invoke-Browser set viewport $qaWidth 900
  foreach ($qaRoute in @('/', '/admissions#admission-form', '/life-at-carmel')) {
    Invoke-Browser open "http://127.0.0.1:5193$qaRoute"
    Invoke-Browser wait 1600
    Invoke-BrowserScript @'
      localStorage.setItem('apostolic-carmel-cookie-consent', 'declined');
      const overflow = document.documentElement.scrollWidth > innerWidth;
      const fields = [...document.querySelectorAll('#admission-form input, #admission-form select')];
      const outside = fields.filter(el => { const r = el.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; });
      if (overflow || outside.length) throw new Error('Horizontal overflow or form fields outside viewport');
      JSON.stringify({path:location.pathname, width:innerWidth, scrollWidth:document.documentElement.scrollWidth, fields:fields.length, overflow});
'@
    if ($qaRoute -eq '/') {
      Invoke-BrowserScript 'window.scrollTo(0,0)'
      Invoke-Browser screenshot (Join-Path $qaRoot "home-$qaWidth.png")
    } elseif ($qaRoute -like '/admissions*') {
      Invoke-BrowserScript "document.getElementById('admission-form').scrollIntoView()"
      Invoke-Browser screenshot (Join-Path $qaRoot "admissions-$qaWidth.png")
    }
  }
} }

foreach ($qaWidth in @(360, 390, 768, 1366)) {
  Invoke-Browser set viewport $qaWidth 900
  Invoke-Browser open 'http://127.0.0.1:5193/'
  Invoke-Browser wait 1600
  Invoke-BrowserScript @'
    window.scrollTo({top:0, behavior:'instant'});
    const cta = [...document.querySelectorAll('a')].find(el => el.textContent.includes('Apply for Admission'));
    const bounds = cta.getBoundingClientRect();
    if (bounds.left < 0 || bounds.right > innerWidth || bounds.bottom > innerHeight) throw new Error('Hero CTA outside first screen');
    if (!cta.href.endsWith('/admissions#admission-form')) throw new Error('Incorrect CTA destination');
    if (innerWidth < 1024) document.querySelector('[aria-controls="mobile-navigation"]').click();
    else document.querySelector('nav a[href="/admissions"]').click();
'@
  if ($qaWidth -lt 1024) {
    Invoke-BrowserScript @'
      const menu = document.getElementById('mobile-navigation');
      if (menu.hidden) throw new Error('Menu did not open');
      const link = menu.querySelector('a[href="/admissions"]');
      if (link.getBoundingClientRect().bottom > innerHeight) throw new Error('Admissions not visible in mobile menu');
      link.click();
'@
  }
  Invoke-BrowserScript @'
    if (location.pathname !== '/admissions') throw new Error('Admissions navigation failed');
    if (!document.getElementById('mobile-navigation').hidden) throw new Error('Mobile menu did not close');
    JSON.stringify({width:innerWidth, navigation:'passed'});
'@
  Invoke-Browser open 'http://127.0.0.1:5193/'
  Invoke-Browser wait 1600
  Invoke-BrowserScript @'
    const cta = [...document.querySelectorAll('a')].find(el => el.textContent.includes('Apply for Admission'));
    cta.click();
'@
  Invoke-Browser wait 1600
  Invoke-BrowserScript @'
    if (location.pathname !== '/admissions' || location.hash !== '#admission-form' || !document.getElementById('admission-form')) throw new Error('Hero CTA route failed');
    JSON.stringify({width:innerWidth, heroCTA:'passed'});
'@
}

Invoke-Browser open 'http://127.0.0.1:5193/life-at-carmel'
Invoke-Browser wait 2000
Invoke-BrowserScript @'
  (async () => {
    for (const path of ['/school-media/campus.jpg', '/school-media/students.jpg', ...Array.from({length:5}, (_, i) => '/hero/' + (i+1) + '.jpg')]) {
      const response = await fetch(path);
      if (!response.ok || !response.headers.get('content-type').startsWith('image/')) throw new Error('Broken image: ' + path);
    }
    const play = [...document.querySelectorAll('button')].find(el => el.textContent.includes('Watch school video'));
    if (!play) throw new Error('Published school video did not render');
    play.scrollIntoView();
    play.click();
    return 'Media URLs and video control passed';
  })();
'@
Invoke-Browser wait 1600
Invoke-BrowserScript @'
  const frame = document.querySelector('iframe[src*="youtube.com/embed/"]');
  if (!frame || !/^https:\/\/www\.youtube\.com\/embed\/[A-Za-z0-9_-]{11}$/.test(frame.src)) throw new Error('School player did not load');
  const r = frame.getBoundingClientRect();
  if (Math.abs(r.width/r.height - 16/9) > .02) throw new Error('Incorrect video aspect ratio');
  'School player passed';
'@
Invoke-Browser errors
