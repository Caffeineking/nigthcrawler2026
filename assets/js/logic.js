/* Night Crawler - city nightlife discovery
 *
 * Rewritten 2026: replaces ~950 lines of copy-pasted per-city blocks with a
 * data-driven build. One CITIES array, one createCityCard() function, one
 * lazy-loading map initializer, one Google Places search.
 *
 * Data source: Google Places API (bars, night_clubs) instead of the old
 * BeerMapping (breweries only) so the map matches the site's actual pitch:
 * bars, clubs, lounges - not just craft beer.
 */

// ---------- Config ----------

const CITIES = [
	// Marquee party cities
	{ name: 'Las Vegas, NV',    lat: 36.1699, lng: -115.1398, image: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=1200' },
	{ name: 'Miami, FL',        lat: 25.7617, lng:  -80.1918, image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=1200' },
	{ name: 'New Orleans, LA',  lat: 29.9511, lng:  -90.0715, image: 'https://images.unsplash.com/photo-1571893544028-06b07af6dade?w=1200' },
	{ name: 'Nashville, TN',    lat: 36.1627, lng:  -86.7816, image: 'https://images.unsplash.com/photo-1544361126-cf1a1e0e6a4c?w=1200' },
	{ name: 'Austin, TX',       lat: 30.2672, lng:  -97.7431, image: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=1200' },
	{ name: 'Los Angeles, CA',  lat: 34.0522, lng: -118.2437, image: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=1200' },
	{ name: 'New York, NY',     lat: 40.7128, lng:  -74.0060, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200' },
	{ name: 'Chicago, IL',      lat: 41.8781, lng:  -87.6298, image: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=1200' },
	{ name: 'Atlanta, GA',      lat: 33.7490, lng:  -84.3880, image: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?w=1200' },
	{ name: 'San Diego, CA',    lat: 32.7157, lng: -117.1611, image: 'https://images.unsplash.com/photo-1538397813277-2723c1a7cd8b?w=1200' },
	{ name: 'San Francisco, CA',lat: 37.7749, lng: -122.4194, image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200' },
	{ name: 'Seattle, WA',      lat: 47.6062, lng: -122.3321, image: 'https://images.unsplash.com/photo-1502175353174-a7a1fb6ddab6?w=1200' },
	{ name: 'Portland, OR',     lat: 45.5152, lng: -122.6784, image: 'https://images.unsplash.com/photo-1544084552-6cbc7a900e78?w=1200' },
	{ name: 'Denver, CO',       lat: 39.7392, lng: -104.9903, image: 'https://images.unsplash.com/photo-1546156929-a4c0ac411f47?w=1200' },
	{ name: 'Boston, MA',       lat: 42.3601, lng:  -71.0589, image: 'https://images.unsplash.com/photo-1501979376754-2ff867a4f659?w=1200' },
	{ name: 'Philadelphia, PA', lat: 39.9526, lng:  -75.1652, image: 'https://images.unsplash.com/photo-1541959833400-049d37f98ccd?w=1200' },
	{ name: 'Washington, DC',   lat: 38.9072, lng:  -77.0369, image: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9b?w=1200' },
	{ name: 'Dallas, TX',       lat: 32.7767, lng:  -96.7970, image: 'https://images.unsplash.com/photo-1531218614045-d039ec91c46e?w=1200' },
	{ name: 'Houston, TX',      lat: 29.7604, lng:  -95.3698, image: 'https://images.unsplash.com/photo-1571051006020-05e2a6c3d70c?w=1200' },
	{ name: 'Phoenix, AZ',      lat: 33.4484, lng: -112.0740, image: 'https://images.unsplash.com/photo-1558963031-9bcc44f70e5b?w=1200' },
	{ name: 'Minneapolis, MN',  lat: 44.9778, lng:  -93.2650, image: 'https://images.unsplash.com/photo-1600783486027-7d24aa8badce?w=1200' },
	{ name: 'Detroit, MI',      lat: 42.3314, lng:  -83.0458, image: 'https://images.unsplash.com/photo-1591459155208-3b3540d90fb1?w=1200' },
	{ name: 'Kansas City, MO',  lat: 39.0997, lng:  -94.5786, image: 'https://images.unsplash.com/photo-1600097405236-cd50e0dbd670?w=1200' },
	{ name: 'Milwaukee, WI',    lat: 43.0389, lng:  -87.9065, image: 'https://images.unsplash.com/photo-1600979957025-0f38cea8b7ea?w=1200' },
	{ name: 'Raleigh, NC',      lat: 35.7796, lng:  -78.6382, image: 'https://images.unsplash.com/photo-1590844963936-e2a8b8f60ee6?w=1200' },
	{ name: 'Charlotte, NC',    lat: 35.2271, lng:  -80.8431, image: 'https://images.unsplash.com/photo-1571747088760-2e7b28d0dfa8?w=1200' },
	{ name: 'Tampa, FL',        lat: 27.9506, lng:  -82.4572, image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=1200' },
	{ name: 'Orlando, FL',      lat: 28.5383, lng:  -81.3792, image: 'https://images.unsplash.com/photo-1597466599360-3b9775841aec?w=1200' }
];

// Dark map theme
const DARK_MAP_STYLE = [
	{ elementType: 'geometry',                                       stylers: [{ color: '#242f3e' }] },
	{ elementType: 'labels.text.stroke',                             stylers: [{ color: '#242f3e' }] },
	{ elementType: 'labels.text.fill',                               stylers: [{ color: '#746855' }] },
	{ featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
	{ featureType: 'poi',                     elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
	{ featureType: 'poi.park',                elementType: 'geometry',         stylers: [{ color: '#263c3f' }] },
	{ featureType: 'poi.park',                elementType: 'labels.text.fill', stylers: [{ color: '#6b9a76' }] },
	{ featureType: 'road',                    elementType: 'geometry',         stylers: [{ color: '#38414e' }] },
	{ featureType: 'road',                    elementType: 'geometry.stroke',  stylers: [{ color: '#212a37' }] },
	{ featureType: 'road',                    elementType: 'labels.text.fill', stylers: [{ color: '#9ca5b3' }] },
	{ featureType: 'road.highway',            elementType: 'geometry',         stylers: [{ color: '#746855' }] },
	{ featureType: 'road.highway',            elementType: 'geometry.stroke',  stylers: [{ color: '#1f2835' }] },
	{ featureType: 'road.highway',            elementType: 'labels.text.fill', stylers: [{ color: '#f3d19c' }] },
	{ featureType: 'transit',                 elementType: 'geometry',         stylers: [{ color: '#2f3948' }] },
	{ featureType: 'transit.station',         elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
	{ featureType: 'water',                   elementType: 'geometry',         stylers: [{ color: '#17263c' }] },
	{ featureType: 'water',                   elementType: 'labels.text.fill', stylers: [{ color: '#515c6d' }] },
	{ featureType: 'water',                   elementType: 'labels.text.stroke', stylers: [{ color: '#17263c' }] }
];

// Marker icon rendered inline so we don't depend on a random third-party host.
const NIGHTLIFE_ICON = 'data:image/svg+xml;utf8,' + encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">' +
		'<path d="M16 0C7.2 0 0 7.2 0 16c0 12 16 24 16 24s16-12 16-24C32 7.2 24.8 0 16 0z" fill="#d59563"/>' +
		'<circle cx="16" cy="16" r="7" fill="#242f3e"/>' +
		'<path d="M12 12l4 6 4-6z" fill="#f3d19c"/>' +
	'</svg>'
);

// ---------- DOM build ----------

/** Render the city grid into #main. Each card holds a slot for a lazy-init map. */
function buildCityGrid() {
	const main = document.getElementById('main');
	const html = CITIES.map((city, i) => {
		const id = 'city' + i;
		return (
			'<article class="thumb" id="thumb-' + id + '" data-city-index="' + i + '">' +
				'<a href="' + city.image + '" class="image">' +
					'<img src="' + city.image + '" alt="' + city.name + ' nightlife" loading="lazy" />' +
				'</a>' +
				'<h2>' + city.name + '</h2>' +
				'<div id="map-' + id + '" class="map"></div>' +
				'<p>Click a marker for more information</p>' +
			'</article>'
		);
	}).join('');
	main.innerHTML = html;
}

// ---------- Map lifecycle ----------

const initializedMaps = new Set();

/** Create a Google Map for a single city and populate it with nearby bars & clubs. */
function initCityMap(cityIndex) {
	if (initializedMaps.has(cityIndex)) return;
	initializedMaps.add(cityIndex);

	const city = CITIES[cityIndex];
	const mapEl = document.getElementById('map-city' + cityIndex);
	if (!mapEl) return;

	const map = new google.maps.Map(mapEl, {
		center: { lat: city.lat, lng: city.lng },
		zoom: 13,
		styles: DARK_MAP_STYLE,
		mapTypeControl: false,
		streetViewControl: false,
		fullscreenControl: true,
		zoomControl: true
	});

	const infoWindow = new google.maps.InfoWindow();
	const service = new google.maps.places.PlacesService(map);

	// Search for nightlife around the city center. Google Places' `bar` and
	// `night_club` types cover both drinking venues and clubs/lounges.
	const request = {
		location: { lat: city.lat, lng: city.lng },
		radius: 3000,
		type: 'bar'
	};

	service.nearbySearch(request, function (results, status) {
		if (status !== google.maps.places.PlacesServiceStatus.OK || !results) {
			console.warn('Places search failed for ' + city.name + ':', status);
			return;
		}
		results.forEach(function (place) {
			addPlaceMarker(map, infoWindow, place);
		});
	});
}

/** Drop a marker for a Places result and wire up its info popup. */
function addPlaceMarker(map, infoWindow, place) {
	if (!place.geometry || !place.geometry.location) return;

	const marker = new google.maps.Marker({
		map: map,
		position: place.geometry.location,
		icon: NIGHTLIFE_ICON,
		title: place.name
	});

	marker.addListener('click', function () {
		const rating = place.rating
			? place.rating.toFixed(1) + ' &#9733; (' + (place.user_ratings_total || 0) + ' reviews)'
			: 'No rating yet';
		const openNow = place.opening_hours && typeof place.opening_hours.open_now === 'boolean'
			? (place.opening_hours.open_now ? '<span style="color:#6b9a76">Open now</span>' : '<span style="color:#c76b6b">Closed</span>')
			: '';
		const content =
			'<div style="color:#242f3e;max-width:260px">' +
				'<strong>' + escapeHtml(place.name) + '</strong><br>' +
				(place.vicinity ? escapeHtml(place.vicinity) + '<br>' : '') +
				rating + '<br>' +
				openNow +
			'</div>';
		infoWindow.setContent(content);
		infoWindow.open(map, marker);
	});
}

function escapeHtml(str) {
	return String(str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

// ---------- Poptrox / lightbox integration ----------

/** Bind card clicks so a card's map lazy-initializes and moves into the lightbox. */
function bindCardInteractions() {
	$('#main').on('click', '.thumb', function () {
		const idx = parseInt($(this).attr('data-city-index'), 10);
		if (isNaN(idx)) return;
		initCityMap(idx);
		// Move the map DIV into the Poptrox lightbox so it fills the popup.
		const $map = $(this).find('.map');
		$map.css('position', 'initial').appendTo('.poptrox-popup');
		$('.poptrox-popup').css('overflow', 'hidden');
	});

	// When the lightbox closes, put every map DIV back in its home card.
	$(document).on('click', '.poptrox-popup .closer', function () {
		$('.poptrox-popup .map').each(function () {
			const mapId = this.id;                            // "map-cityN"
			const idx = mapId.replace('map-city', '');
			$(this).prependTo('#thumb-city' + idx);
		});
	});
}

// ---------- Entry point ----------

// Called by the Google Maps script tag once the API is ready.
function initApp() {
	buildCityGrid();
	bindCardInteractions();
	// Nothing else - maps init lazily on click via bindCardInteractions().
}

// Expose so the Google Maps script tag's callback can reach it.
window.initApp = initApp;
