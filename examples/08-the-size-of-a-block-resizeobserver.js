new ResizeObserver(([entry]) => {
  chart.resize(entry.contentRect.width);
}).observe(document.querySelector('.chart'));
