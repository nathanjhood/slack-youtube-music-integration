console.log('[ytm-slack] content script loaded');
console.log('[ytm-slack] runtime id', chrome?.runtime?.id);

function text(el) {
  return el?.textContent?.trim() || '';
}

function readTrack() {
  const titleEl =
    document.querySelector('ytmusic-player-bar .title') ||
    document.querySelector('yt-formatted-string.title');

  const artistEl =
    document.querySelector('ytmusic-player-bar .byline') ||
    document.querySelector('yt-formatted-string.byline');

  const playPauseButton =
    document.querySelector(
      'ytmusic-player-bar tp-yt-paper-icon-button.play-pause-button'
    ) || document.querySelector('ytmusic-player-bar .play-pause-button');

  const rawTitle = playPauseButton?.getAttribute('title') || '';
  const rawAria = playPauseButton?.getAttribute('aria-label') || '';
  const rawLabel = `${rawTitle} ${rawAria}`.trim().toLowerCase();

  const playing =
    rawLabel.includes('pause') ||
    rawLabel.includes('pause track') ||
    rawLabel.includes('pause song');

  const state = {
    title: text(titleEl),
    artist: text(artistEl),
    playing,
    source: 'youtube-music',
  };

  console.log('[ytm-slack] readTrack', {
    state,
    rawTitle,
    rawAria,
    playPauseButton,
  });

  return state;
}

let lastSerialized = '';

function emit(reason = 'unknown') {
  const state = readTrack();
  const serialized = JSON.stringify(state);

  console.log('[ytm-slack] emit called', reason, state);

  if (serialized === lastSerialized) {
    console.log('[ytm-slack] emit skipped unchanged');
    return;
  }

  lastSerialized = serialized;

  console.log('[ytm-slack] about to send message', state);

  try {
    chrome.runtime.sendMessage(
      {
        type: 'NOW_PLAYING_UPDATE',
        payload: state,
      },
      (response) => {
        console.log('[ytm-slack] sendMessage response', response);

        if (chrome.runtime.lastError) {
          console.error(
            '[ytm-slack] sendMessage lastError',
            chrome.runtime.lastError.message
          );
        }
      }
    );
  } catch (err) {
    console.error('[ytm-slack] sendMessage threw', err);
  }
}

const observer = new MutationObserver(() => {
  clearTimeout(window.__ytmSlackDebounce);
  window.__ytmSlackDebounce = setTimeout(() => emit('mutation'), 400);
});

observer.observe(document.documentElement, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
});

setInterval(() => emit('interval'), 10000);
emit('startup');
