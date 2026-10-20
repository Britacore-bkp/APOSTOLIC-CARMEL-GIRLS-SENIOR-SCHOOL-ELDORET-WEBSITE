param([Parameter(Mandatory=$true)][string]$BrowserExecutable)
$ErrorActionPreference = 'Stop'
$qaSession = 'carmel-school-updates'
$qaRoot = Join-Path $PSScriptRoot '../qa.local'
New-Item -ItemType Directory -Force $qaRoot | Out-Null
function Invoke-Browser {
  & $BrowserExecutable --session $qaSession @args
  if ($LASTEXITCODE -ne 0) { throw "Browser command failed: $args" }
}
function Invoke-Script([string]$Source) {
  $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($Source))
  Invoke-Browser eval "eval(atob('$encoded'))"
}

foreach ($qaWidth in @(360, 390, 768, 1366)) {
  Invoke-Browser set viewport $qaWidth 900
  foreach ($qaRoute in @('/', '/admissions', '/life-at-carmel', '/staff', '/alumni', '/join-our-community')) {
    Invoke-Browser open "http://127.0.0.1:5193$qaRoute"
    Invoke-Browser wait 1400
    Invoke-Script @'
      const buttons = [...document.querySelectorAll('button')];
      buttons.find(el => el.textContent.trim() === 'Decline')?.click();
      if (document.documentElement.scrollWidth > innerWidth) throw new Error('Horizontal overflow at '+location.pathname);
      const text = document.querySelector('main').textContent;
      if (location.pathname === '/admissions') {
        const pathways = document.getElementById('pathways').textContent;
        for (const subject of ['CSL','French','German','Home Science','Media Technology','General Science']) if (!pathways.includes(subject)) throw new Error('Missing subject '+subject);
        if (pathways.includes('Languages')) throw new Error('Outdated Languages subject');
      }
      if (location.pathname === '/life-at-carmel') {
        if (document.getElementById('facilities')) throw new Error('Facilities section remains');
        if (!document.getElementById('activities') || !document.getElementById('co-curricular-calendar')) throw new Error('Missing co-curricular content');
      }
      if (location.pathname === '/staff') {
        if (text.includes('Staff Gallery')) throw new Error('Staff gallery remains');
        const categories = [...document.querySelectorAll('h3')].map(el=>el.textContent);
        if (!categories.includes('Academic Staff') || !categories.includes('Support Staff') || categories.includes('Pastoral Care') || categories.includes('Boarding Mistresses')) throw new Error('Incorrect staff groups');
      }
      if (location.pathname === '/alumni' && text.includes('Join Alumni Association')) throw new Error('Alumni join button remains');
      JSON.stringify({route:location.pathname, width:innerWidth, overflow:false, content:'passed'});
'@
    if ($qaRoute -eq '/') {
      Invoke-Script @'
        const menu = document.getElementById('mobile-navigation');
        const nav = innerWidth < 1280 ? menu : document.querySelector('nav');
        if (innerWidth < 1280) document.querySelector('[aria-controls="mobile-navigation"]').click();
        const links = [...nav.querySelectorAll('a')];
        if (links.some(el => el.textContent.trim() === 'Curricula' || el.textContent.trim() === 'Our Facilities')) throw new Error('Old navigation remains');
        const life = links.find(el=>el.textContent.trim() === 'Life at ACGSS');
        if (!life || life.closest('[class*="absolute"]')) throw new Error('Life at ACGSS is not a standalone link');
        life.click();
'@
      Invoke-Script "if (location.pathname !== '/life-at-carmel') throw new Error('Life navigation failed');"
    }
    if ($qaRoute -eq '/join-our-community') {
      Invoke-Script @'
        const teaching = [...document.querySelectorAll('button')].find(el => el.querySelector('h3')?.textContent === 'Teaching Staff');
        teaching.click();
'@
      Invoke-Browser wait 800
      Invoke-Script @'
        if (!document.querySelector('[aria-label="Teaching vacancy notices"]')) throw new Error('Teaching notices not selected');
        const nonTeaching = [...document.querySelectorAll('button')].find(el => el.querySelector('h3')?.textContent === 'Non-Teaching Staff');
        nonTeaching.click();
'@
      Invoke-Browser wait 800
      Invoke-Script @'
        if (!document.querySelector('[aria-label="Non-teaching vacancy notices"]')) throw new Error('Non-teaching notices not selected');
'@
    }
  }
}

foreach ($legacyRoute in @('/curricula', '/co-curricular')) {
  Invoke-Browser open "http://127.0.0.1:5193$legacyRoute"
  Invoke-Browser wait 800
  Invoke-Script @'
    if (!['/admissions#pathways','/life-at-carmel#activities'].includes(location.pathname+location.hash)) throw new Error('Legacy route did not redirect');
    location.pathname+location.hash;
'@
}
Invoke-Browser set viewport 1366 900
Invoke-Browser open 'http://127.0.0.1:5193/'
Invoke-Browser wait 1800
Invoke-Browser screenshot (Join-Path $qaRoot 'school-navigation-1366.png')
Invoke-Browser errors
