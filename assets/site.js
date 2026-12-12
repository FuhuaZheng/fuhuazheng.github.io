const cv = document.querySelector('.get-cv');
if (cv && location.protocol === 'file:') {
  cv.removeAttribute('download');
  cv.querySelector('use').setAttribute('href', '#document');
  cv.lastChild.textContent = ' View CV (PDF)';
}

// A real video element remains available with browser controls if JS is off.
for (const clip of document.querySelectorAll('.clip')) {
  const movie = clip.querySelector('video');
  const play = document.createElement('button');
  play.className = 'play';
  play.type = 'button';
  play.setAttribute('aria-label', 'Play video of the Mandalay earthquake');
  play.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 9v22l17-11Z" fill="currentColor"/></svg>';
  const time = document.createElement('span');
  time.className = 'duration';
  time.textContent = '0:22';
  clip.append(play, time);
  movie.controls = false;
  const reveal = () => {
    play.hidden = time.hidden = true;
    movie.controls = true;
  };
  async function start(offset = 0) {
    reveal();
    movie.focus({preventScroll:true});
    if (offset) movie.currentTime = offset;
    try {
      await movie.play();
    } catch {
      // Mobile browsers may require a tap inside the player.
      movie.controls = true;
    }
  }
  // Following the cover's play link opens the video. Normal project visits stay paused.
  if (location.hash === '#video' && document.getElementById('video')) {
    start();
    // Keep the full frame visible on short landscape screens.
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (movie.getBoundingClientRect().bottom > window.innerHeight)
        movie.scrollIntoView({block:'center'});
    }), {once:true});
  }
  play.addEventListener('click', () => start());
  movie.addEventListener('play', reveal);
  movie.addEventListener('ended', () => {
    movie.controls = false;
    play.hidden = time.hidden = false;
  });
  const cue = clip.closest('figure')?.querySelector('[data-seek]');
  if (cue) {
    cue.hidden = false;
    cue.addEventListener('click', () => start(Number(cue.dataset.seek)));
  }
}

if (typeof HTMLDialogElement !== 'undefined') {
  const portrait = document.querySelector('.portrait');
  if (portrait) {
    const viewer = document.createElement('dialog');
    viewer.className = 'portrait-viewer';
    viewer.setAttribute('aria-label', 'Portrait of Fuhua Zheng');
    const toolbar = document.createElement('div');
    const title = document.createElement('span');
    title.textContent = 'Fuhua Zheng';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close ×';
    const photo = new Image();
    photo.alt = 'Fuhua Zheng sitting outdoors';
    toolbar.append(title, close);
    viewer.append(toolbar, photo);
    document.body.append(viewer);
    portrait.addEventListener('click', event => {
      event.preventDefault();
      if (!photo.src) photo.src = portrait.href;
      viewer.showModal();
      close.focus();
    });
    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  }
  document.querySelectorAll('.story figure img').forEach(image => {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'expand';
    trigger.setAttribute('aria-label', 'Enlarge figure: ' + image.alt);
    trigger.setAttribute('aria-haspopup', 'dialog');
    image.replaceWith(trigger);
    trigger.append(image);
    const viewer = document.createElement('dialog');
    viewer.setAttribute('aria-label', 'Enlarged research figure');
    const toolbar = document.createElement('div');
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close ×';
    const source = document.createElement('a');
    source.href = image.dataset.full || image.src;
    source.textContent = 'Open original ↗';
    source.target = '_blank';
    source.rel = 'noopener';
    const view = document.createElement('div');
    view.className = 'full-figure';
    const large = new Image();
    large.alt = image.alt;
    view.append(large);
    toolbar.append(source, close);
    viewer.append(toolbar, view);
    document.body.append(viewer);
    trigger.addEventListener('click', () => {
      // A figure in a closed dialog would otherwise download on page load.
      if (!large.src) large.src = source.href;
      viewer.showModal();
      close.focus();
      view.scrollTop = 0;
      const center = () => { view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2; };
      if (large.complete) center();
      else large.addEventListener('load', center, {once:true});
    });
    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  });
}
