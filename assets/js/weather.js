/**
 * Header weather widget (_includes/weather.html).
 *
 * Data comes from wttr.in (JSON format j1), with wttr.is as a drop-in fallback.
 * With no location in the URL wttr.in resolves the reader's approximate location
 * from the IP address. The "Use precise location" button asks the browser for
 * coordinates, rounds them to three decimals, and re-queries; they live in memory
 * only and are never written to storage.
 *
 * Every number is fetched live. The widget starts hidden and is revealed only
 * after a successful response; a failed refresh hides it again, so no stale
 * temperature is ever shown.
 */
(function () {
  'use strict';

  var root = document.querySelector('[data-weather]');
  if (!root) return;

  var toggle = root.querySelector('[data-weather-toggle]');
  var popover = root.querySelector('[data-weather-popover]');
  var iconEl = root.querySelector('[data-weather-icon]');
  var tempEl = root.querySelector('[data-weather-temp]');
  var placeEl = root.querySelector('[data-weather-place]');
  var nowEl = root.querySelector('[data-weather-now]');
  var daysEl = root.querySelector('[data-weather-days]');
  var statusEl = root.querySelector('[data-weather-status]');
  var locateBtn = root.querySelector('[data-weather-locate]');

  var refreshMs = Math.max(60, parseInt(root.getAttribute('data-refresh'), 10) || 600) * 1000;
  var hosts = ['https://wttr.in', 'https://wttr.is'];
  var coords = null; // "lat,lon" after the reader asks for precise location; memory only
  var timer = null;

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var CLOUD = '<path d="M17.5 16H7a3.5 3.5 0 0 1-.4-6.98A5 5 0 0 1 16.6 10.6 2.8 2.8 0 0 1 17.5 16z"/>';

  var ICONS = {
    clear: SVG_OPEN + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    partly: SVG_OPEN + '<circle cx="16" cy="8" r="2.5"/><path d="M16 3v1.5M21 8h-1.5M19.5 4.5l-1 1M17 19H7.5a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.6 12.8 3.1 3.1 0 0 1 17 19z"/></svg>',
    cloudy: SVG_OPEN + '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    fog: SVG_OPEN + '<path d="M4 9h16M6 13h12M4 17h16"/></svg>',
    rain: SVG_OPEN + CLOUD + '<path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/></svg>',
    sleet: SVG_OPEN + CLOUD + '<path d="M8 19l-1 2M12 19l-1 2"/><circle cx="16" cy="20" r="1" fill="currentColor" stroke="none"/></svg>',
    snow: SVG_OPEN + CLOUD + '<circle cx="8" cy="19.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="20.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="19.5" r="1" fill="currentColor" stroke="none"/></svg>',
    thunder: SVG_OPEN + CLOUD + '<path d="M13 16l-1.5 3.5h3L12 23"/></svg>'
  };

  // WorldWeatherOnline condition codes, as returned in weatherCode.
  function iconFor(code) {
    var c = parseInt(code, 10);
    if (isNaN(c)) return 'cloudy';
    if (c === 113) return 'clear';
    if (c === 116) return 'partly';
    if (c === 119 || c === 122) return 'cloudy';
    if (c === 143 || c === 248 || c === 260) return 'fog';
    if (c === 200 || c === 386 || c === 389 || c === 392 || c === 395) return 'thunder';
    if (c === 227 || c === 230 || c === 323 || c === 326 || c === 329 || c === 332 || c === 335 || c === 338 || c === 368 || c === 371) return 'snow';
    if (c === 179 || c === 182 || c === 185 || c === 281 || c === 284 || c === 311 || c === 314 || c === 317 || c === 320 || c === 350 || c === 362 || c === 365 || c === 374 || c === 377) return 'sleet';
    if (c === 176 || c === 263 || c === 266 || c === 293 || c === 296 || c === 299 || c === 302 || c === 305 || c === 308 || c === 353 || c === 356 || c === 359) return 'rain';
    return 'cloudy';
  }

  function text(node, value) {
    if (node) node.textContent = value == null ? '' : String(value);
  }

  function describe(list) {
    return (list && list[0] && list[0].value ? String(list[0].value) : '').trim();
  }

  function placeName(data) {
    var area = (data && data.nearest_area && data.nearest_area[0]) || {};
    var name = describe(area.areaName);
    var country = describe(area.country);
    if (name && country && name.toLowerCase() !== country.toLowerCase()) {
      return name + ', ' + country;
    }
    return name || country || 'Your location';
  }

  function current(data) {
    var cc = data && data.current_condition && data.current_condition[0];
    if (!cc) return null;
    return {
      code: cc.weatherCode,
      temp: parseFloat(cc.temp_C),
      feels: parseFloat(cc.FeelsLikeC),
      desc: describe(cc.weatherDesc)
    };
  }

  function forecast(data) {
    var days = (data && data.weather) || [];
    return days.slice(0, 3).map(function (day) {
      var hourly = day.hourly || [];
      // 12:00 local is the usual daytime summary; fall back to the middle hour.
      var noon = hourly[4] || hourly[Math.floor(hourly.length / 2)] || {};
      return {
        date: day.date,
        code: noon.weatherCode,
        desc: describe(noon.weatherDesc),
        high: parseInt(day.maxtempC, 10),
        low: parseInt(day.mintempC, 10)
      };
    });
  }

  function formatDay(date) {
    var d = new Date(String(date) + 'T12:00:00');
    if (isNaN(d)) return date || '';
    try {
      return new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(d);
    } catch (e) {
      return date || '';
    }
  }

  function formatRange(high, low) {
    if (isNaN(high) || isNaN(low)) return '';
    return Math.round(high) + '° / ' + Math.round(low) + '°';
  }

  function renderDays(days) {
    daysEl.textContent = '';
    days.forEach(function (day, index) {
      var li = document.createElement('li');
      li.className = 'weather-day';

      var name = document.createElement('span');
      name.className = 'weather-day-name';
      name.textContent = index === 0 ? 'Today' : formatDay(day.date);

      var icon = document.createElement('span');
      icon.className = 'weather-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = ICONS[iconFor(day.code)];

      var desc = document.createElement('span');
      desc.className = 'weather-day-desc';
      desc.textContent = day.desc;
      if (day.desc) desc.title = day.desc;

      var range = document.createElement('span');
      range.className = 'weather-day-temp';
      range.textContent = formatRange(day.high, day.low);

      li.appendChild(name);
      li.appendChild(icon);
      li.appendChild(desc);
      li.appendChild(range);
      daysEl.appendChild(li);
    });
  }

  function paint(data) {
    var now = current(data);
    if (!now || isNaN(now.temp)) throw new Error('missing current conditions');

    iconEl.innerHTML = ICONS[iconFor(now.code)];
    var temp = Math.round(now.temp) + '°C';
    text(tempEl, temp);
    toggle.setAttribute(
      'aria-label',
      'Weather: ' + Math.round(now.temp) + ' degrees Celsius'
        + (now.desc ? ', ' + now.desc : '')
        + '. Open 3-day forecast'
    );

    text(placeEl, placeName(data));
    var parts = [];
    if (now.desc) parts.push(now.desc);
    if (!isNaN(now.feels)) parts.push('feels like ' + Math.round(now.feels) + '°C');
    text(nowEl, parts.join(' · '));

    renderDays(forecast(data));
    root.hidden = false;
  }

  // Try wttr.in first, then the documented drop-in mirror wttr.is.
  function fetchWeather(location) {
    var index = 0;

    function attempt() {
      var host = hosts[index++];
      if (!host) return Promise.reject(new Error('weather unavailable'));
      var url = host + '/' + (location ? '~' + location : '') + '?format=j1';
      return fetch(url, {
        credentials: 'omit',
        headers: { Accept: 'application/json' },
        referrerPolicy: 'no-referrer'
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .catch(function (err) {
          if (index < hosts.length) return attempt();
          throw err;
        });
    }

    return attempt();
  }

  function setStatus(message) {
    text(statusEl, message);
  }

  function closePopover() {
    if (popover.hidden) return;
    popover.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openPopover() {
    popover.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
  }

  function schedule() {
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(update, refreshMs);
  }

  function stop() {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  }

  function update() {
    fetchWeather(coords)
      .then(function (data) {
        paint(data);
      })
      .catch(function () {
        // No fresh reading, no widget. A stale temperature is worse than none.
        root.hidden = true;
        closePopover();
      });
  }

  function start() {
    if (timer) return;
    update();
    schedule();
  }

  function usePreciseLocation() {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not available in this browser.');
      return;
    }
    locateBtn.disabled = true;
    locateBtn.textContent = 'Locating…';
    setStatus('');

    navigator.geolocation.getCurrentPosition(
      function (position) {
        var location = position.coords.latitude.toFixed(3) + ',' + position.coords.longitude.toFixed(3);
        fetchWeather(location)
          .then(function (data) {
            coords = location;
            paint(data);
            locateBtn.textContent = 'Using precise location';
            setStatus('');
            schedule();
          })
          .catch(function () {
            locateBtn.disabled = false;
            locateBtn.textContent = 'Use precise location';
            setStatus('Could not fetch weather for your location. Still showing your approximate location.');
          });
      },
      function (err) {
        locateBtn.disabled = false;
        locateBtn.textContent = 'Use precise location';
        if (err && err.code === 1) {
          setStatus('Location permission denied. Still showing your approximate location.');
        } else {
          setStatus('Location unavailable. Still showing your approximate location.');
        }
      },
      { maximumAge: 600000, timeout: 10000 }
    );
  }

  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    if (popover.hidden) openPopover();
    else closePopover();
  });

  document.addEventListener('click', function (event) {
    if (!root.contains(event.target)) closePopover();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !popover.hidden) {
      closePopover();
      toggle.focus();
    }
  });

  locateBtn.addEventListener('click', usePreciseLocation);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  start();
})();
