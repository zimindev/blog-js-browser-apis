const url = new URL(location.href);
url.searchParams.get('page');     // read ?page=2
url.searchParams.set('page', 3);
history.pushState({}, '', url);   // change without reloading
