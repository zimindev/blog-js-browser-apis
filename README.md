# JavaScript Browser APIs: Clipboard, Share, Observer 🧭

![JavaScript Browser APIs: Clipboard, Share, Observer](cover.png)

> Useful things already built into the browser: clipboard, share, IntersectionObserver, full screen, online status, page visibility.

📖 Read on the blog: [blog.zimin.dev/javascript-browser-apis-clipboard-share-observer](https://blog.zimin.dev/javascript-browser-apis-clipboard-share-observer/)

▶️ Live demo: [zimindev.github.io/blog-js-browser-apis](https://zimindev.github.io/blog-js-browser-apis/)

Hi, friends! Before you install a library, check whether the browser already has it. Here is a small set of APIs that I reach for most often.

```html
<div class="panel">
  <button type="button" id="copy">📋 Copy the text</button>
  <button type="button" id="share">📤 Share</button>
  <button type="button" id="full">⛶ Full screen</button>
</div>
<p id="state" role="status">Press something.</p>
<p>Network: <strong id="network"></strong></p>
<div class="feed" tabindex="0" aria-label="A list to scroll">
  <div>Scroll me ↓</div><div>One</div><div>Two</div><div>Three</div><div>Four</div>
</div>
```

## The clipboard

```javascript
const state = document.querySelector('#state');

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Hello from blog.zimin.dev!');
    state.textContent = 'Copied. Paste it somewhere.';
  } catch {
    state.textContent = 'The browser did not allow copying.';
  }
});
```

It works only over HTTPS (and on localhost) and after an action of the visitor.

## The "Share" window

```javascript
document.querySelector('#share').addEventListener('click', async () => {
  if (!navigator.share) {
    state.textContent = 'This browser cannot share. Offer copying instead.';
    return;
  }
  try {
    await navigator.share({ title: 'My blog', url: 'https://blog.zimin.dev/' });
    state.textContent = 'Thank you!';
  } catch {
    state.textContent = 'Cancelled.';
  }
});
```

On a phone the familiar system window with messengers will open, without any third-party buttons.

## Full screen

```javascript
document.querySelector('#full').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    state.textContent = 'Full screen is not available here.';
  }
});
```

## Who appeared on the screen: IntersectionObserver

It replaces calculations on `scroll`. It is used for animations on appearance, infinite lists and counting views:

```javascript
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  }
}, { root: document.querySelector('.feed'), threshold: 0.6 });

document.querySelectorAll('.feed div').forEach((item) => observer.observe(item));
```

## Online or not

```javascript
const showNetwork = () => {
  document.querySelector('#network').textContent = navigator.onLine ? 'online' : 'offline';
};

window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);
showNetwork();
```

`onLine` only tells that there is a connection to some network. It does not guarantee that the Internet works.

## The tab was hidden

```javascript
document.addEventListener('visibilitychange', () => {
  if (document.hidden) video.pause();
});
```

## The size of a block: ResizeObserver

```javascript
new ResizeObserver(([entry]) => {
  chart.resize(entry.contentRect.width);
}).observe(document.querySelector('.chart'));
```

## The address bar

```javascript
const url = new URL(location.href);
url.searchParams.get('page');     // read ?page=2
url.searchParams.set('page', 3);
history.pushState({}, '', url);   // change without reloading
```

## Geolocation

```javascript
navigator.geolocation.getCurrentPosition(
  ({ coords }) => console.log(coords.latitude, coords.longitude),
  () => console.log('No permission')
);
```

Ask for permission only after a click on a clear button such as "Find the nearest shop". A request right after opening the page is almost always refused.

## Check the support

```javascript
if ('share' in navigator) showShareButton();
```

Read more: [Web APIs on MDN](https://developer.mozilla.org/en-US/docs/Web/API).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.html](examples/01-intro.html)
- [02-the-clipboard.js](examples/02-the-clipboard.js)
- [03-the-share-window.js](examples/03-the-share-window.js)
- [04-full-screen.js](examples/04-full-screen.js)
- [05-who-appeared-on-the-screen-intersectionobserv.js](examples/05-who-appeared-on-the-screen-intersectionobserv.js)
- [06-online-or-not.js](examples/06-online-or-not.js)
- [07-the-tab-was-hidden.js](examples/07-the-tab-was-hidden.js)
- [08-the-size-of-a-block-resizeobserver.js](examples/08-the-size-of-a-block-resizeobserver.js)
- [09-the-address-bar.js](examples/09-the-address-bar.js)
- [10-geolocation.js](examples/10-geolocation.js)
- [11-check-the-support.js](examples/11-check-the-support.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
