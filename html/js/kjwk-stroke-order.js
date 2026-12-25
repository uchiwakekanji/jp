/* KanjiVG SVG stroke-order viewer for the current Uchiwake kanji. */
(function() {
	'use strict';

	const SVG_NS = 'http://www.w3.org/2000/svg';
	const KANJIVG_BASE = 'https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/';
	const KANJIVG_FALLBACK = 'https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/';
	const COMPONENT_COLORS = ['#4f9bb5', '#9070ad', '#d08b3f', '#548b69', '#b56879'];
	const strokeSvgCache = new Map();
	let strokeOrderRequest = 0;
	let strokeOrderAnimation = 0;
	let strokeOrderAnimations = [];
	let loadedStrokeCharacter = '';

	function currentElements() {
		return {
			modal: document.getElementById('stroke-order-modal'),
			stage: document.getElementById('stroke-order-stage'),
			status: document.getElementById('stroke-order-status'),
			character: document.getElementById('stroke-order-character'),
			numbers: document.getElementById('stroke-order-numbers'),
			radical: document.getElementById('stroke-order-radical'),
			components: document.getElementById('stroke-order-components'),
			types: document.getElementById('stroke-order-types'),
			animate: document.getElementById('stroke-order-animate')
		};
	}

	function kanjiVgCode(kanji) {
		return kanji.codePointAt(0).toString(16).toLowerCase().padStart(5, '0');
	}

	function fetchKanjiVg(kanji) {
		if (strokeSvgCache.has(kanji)) return Promise.resolve(strokeSvgCache.get(kanji));
		let code = kanjiVgCode(kanji);
		let urls = [KANJIVG_BASE + code + '.svg', KANJIVG_FALLBACK + code + '.svg'];
		function tryUrl(index) {
			if (index >= urls.length) return Promise.reject(new Error('KanjiVG diagram unavailable'));
			return fetch(urls[index], { mode: 'cors', cache: 'force-cache' }).then(function(response) {
				if (!response.ok) throw new Error('KanjiVG diagram not found');
				return response.text();
			}).catch(function() {
				return tryUrl(index + 1);
			});
		}
		return tryUrl(0).then(function(source) {
			strokeSvgCache.set(kanji, source);
			if (strokeSvgCache.size > 24) strokeSvgCache.delete(strokeSvgCache.keys().next().value);
			return source;
		});
	}

	function parseKanjiVg(source) {
		let parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
		let svg = parsed.documentElement;
		if (!svg || svg.localName !== 'svg' || parsed.querySelector('parsererror')) throw new Error('Invalid KanjiVG SVG');
		Array.from(svg.querySelectorAll('script, foreignObject, iframe, object, embed')).forEach(function(node) { node.remove(); });
		Array.from(svg.querySelectorAll('*')).forEach(function(node) {
			Array.from(node.attributes).forEach(function(attribute) {
				if (/^on/i.test(attribute.name)) node.removeAttribute(attribute.name);
				if ((attribute.localName === 'href' || attribute.name === 'xlink:href') && !/^#/.test(attribute.value)) node.removeAttribute(attribute.name);
			});
		});
		if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 109 109');
		svg.setAttribute('role', 'img');
		svg.setAttribute('aria-label', 'Kanji strokes in order');
		svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
		svg.removeAttribute('width');
		svg.removeAttribute('height');
		return document.importNode(svg, true);
	}

	function namespacedAttribute(node, wantedName) {
		let attribute = Array.from(node.attributes || []).find(function(item) { return item.localName === wantedName; });
		return attribute ? attribute.value : '';
	}

	function strokePaths(svg) {
		let pathGroup = Array.from(svg.querySelectorAll('g')).find(function(group) { return /StrokePaths_/.test(group.id || ''); });
		return pathGroup ? Array.from(pathGroup.querySelectorAll('path')) : [];
	}

	function findStrokeNumbers(svg) {
		let group = Array.from(svg.querySelectorAll('g')).find(function(item) { return /StrokeNumbers_/.test(item.id || ''); });
		return group ? Array.from(group.querySelectorAll('text')) : [];
	}

	function findRadicalPaths(svg) {
		let radicalPaths = new Set();
		Array.from(svg.querySelectorAll('g')).forEach(function(group) {
			if (!namespacedAttribute(group, 'radical')) return;
			group.querySelectorAll('path').forEach(function(path) { radicalPaths.add(path); });
		});
		return radicalPaths;
	}

	function findComponentColors(svg, paths) {
		let pathGroup = Array.from(svg.querySelectorAll('g')).find(function(group) { return /StrokePaths_/.test(group.id || ''); });
		let mainGroup = pathGroup && Array.from(pathGroup.children).find(function(child) { return child.localName === 'g'; });
		let componentGroups = mainGroup ? Array.from(mainGroup.children).filter(function(child) {
			return child.localName === 'g' && namespacedAttribute(child, 'element');
		}) : [];
		let colors = new Map();
		paths.forEach(function(path) {
			let componentIndex = componentGroups.findIndex(function(group) { return group.contains(path); });
			if (componentIndex >= 0) colors.set(path, COMPONENT_COLORS[componentIndex % COMPONENT_COLORS.length]);
		});
		return colors;
	}

	function clearStrokeTypeLabels(svg) {
		svg.querySelectorAll('.kjwk-stroke-type-label').forEach(function(label) { label.remove(); });
	}

	function updateStrokeTypeLabels(svg, paths, enabled) {
		clearStrokeTypeLabels(svg);
		if (!enabled) return;
		paths.forEach(function(path) {
			let type = namespacedAttribute(path, 'type');
			if (!type || typeof path.getPointAtLength !== 'function') return;
			let point;
			try { point = path.getPointAtLength(Math.min(path.getTotalLength(), 3)); } catch (error) { return; }
			let label = document.createElementNS(SVG_NS, 'text');
			label.setAttribute('x', String(point.x + 1.5));
			label.setAttribute('y', String(point.y - 1.5));
			label.setAttribute('class', 'kjwk-stroke-type-label');
			label.textContent = type;
			svg.appendChild(label);
		});
	}

	function updateStrokeOptions() {
		let elements = currentElements();
		let svg = elements.stage && elements.stage.querySelector('svg');
		if (!svg) return;
		let dark = document.documentElement.dataset.theme === 'dark';
		let componentColors = dark ? ['#74c5df', '#c39be0', '#ffc36b', '#87d4a0', '#ee9aa9'] : COMPONENT_COLORS;
		let paths = strokePaths(svg);
		let radicals = findRadicalPaths(svg);
		let pathComponentColors = findComponentColors(svg, paths);
		paths.forEach(function(path) {
			let componentColor = pathComponentColors.get(path);
			if (componentColor && dark) componentColor = componentColors[COMPONENT_COLORS.indexOf(componentColor) % componentColors.length];
			let color = elements.components.checked ? (componentColor || (dark ? '#d6deed' : '#334155')) : (dark ? '#d6deed' : '#334155');
			if (elements.radical.checked && radicals.has(path)) color = dark ? '#71e09b' : '#2f9e63';
			path.style.stroke = color;
			path.style.strokeWidth = '3';
		});
		findStrokeNumbers(svg).forEach(function(label) {
			label.style.display = elements.numbers.checked ? '' : 'none';
			label.style.fill = dark ? '#d6deed' : '#344054';
		});
		updateStrokeTypeLabels(svg, paths, elements.types.checked);
	}

	function stopStrokeAnimation() {
		strokeOrderAnimation++;
		strokeOrderAnimations.forEach(function(animation) { try { animation.cancel(); } catch (error) { /* Already finished. */ } });
		strokeOrderAnimations = [];
		let elements = currentElements();
		if (!elements.stage) return;
		elements.stage.querySelectorAll('path').forEach(function(path) {
			path.style.strokeDasharray = '';
			path.style.strokeDashoffset = '';
		});
	}

	async function animateStrokeOrder() {
		let elements = currentElements();
		let svg = elements.stage && elements.stage.querySelector('svg');
		if (!svg) return;
		stopStrokeAnimation();
		updateStrokeOptions();
		let run = strokeOrderAnimation;
		let paths = strokePaths(svg);
		if (elements.status) elements.status.textContent = 'Animating ' + loadedStrokeCharacter + '…';
		for (let path of paths) {
			if (run !== strokeOrderAnimation) return;
			let length;
			try { length = path.getTotalLength(); } catch (error) { continue; }
			path.style.strokeDasharray = length + ' ' + length;
			path.style.strokeDashoffset = String(length);
			if (typeof path.animate === 'function') {
				let animation = path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], { duration: 300, easing: 'ease-out', fill: 'forwards' });
				strokeOrderAnimations.push(animation);
				try { await animation.finished; } catch (error) { return; }
			} else {
				path.style.strokeDashoffset = '0';
				await new Promise(function(resolve) { window.setTimeout(resolve, 300); });
			}
		}
		if (run === strokeOrderAnimation && elements.status) elements.status.textContent = loadedStrokeCharacter + ' · ' + paths.length + ' strokes';
	}

	function setStrokeStatus(message, loading) {
		let elements = currentElements();
		if (!elements.status) return;
		elements.status.textContent = message;
		elements.status.hidden = false;
		elements.status.classList.toggle('is-loading', !!loading);
	}

	async function loadStrokeOrder(kanji) {
		let elements = currentElements();
		let request = ++strokeOrderRequest;
		stopStrokeAnimation();
		loadedStrokeCharacter = '';
		if (elements.character) elements.character.textContent = kanji;
		if (elements.stage) elements.stage.querySelectorAll('svg').forEach(function(svg) { svg.remove(); });
		setStrokeStatus('Loading KanjiVG strokes…', true);
		try {
			let source = await fetchKanjiVg(kanji);
			if (request !== strokeOrderRequest) return;
			let svg = parseKanjiVg(source);
			let paths = strokePaths(svg);
			if (!paths.length) throw new Error('No strokes in KanjiVG diagram');
			loadedStrokeCharacter = kanji;
			elements.stage.appendChild(svg);
			setStrokeStatus(kanji + ' · ' + paths.length + ' strokes', false);
			updateStrokeOptions();
		} catch (error) {
			if (request !== strokeOrderRequest) return;
			setStrokeStatus('KanjiVG data is unavailable for ' + kanji + '. Check the connection or try another kanji.', false);
		}
	}

	function openStrokeOrder() {
		let kanji = document.getElementById('kanji777');
		kanji = kanji ? Array.from(kanji.textContent.trim())[0] : '';
		if (!kanji) return;
		$('#stroke-order-modal').modal('show');
		loadStrokeOrder(kanji);
	}

	function setupStrokeOrderViewer() {
		let elements = currentElements();
		if (!elements.modal || !elements.stage) return;
		[elements.numbers, elements.radical, elements.components, elements.types].forEach(function(input) {
			input.addEventListener('change', updateStrokeOptions);
		});
		elements.animate.addEventListener('click', animateStrokeOrder);
		$('#stroke-order-modal').on('hidden.bs.modal', stopStrokeAnimation);
	}

	window.openStrokeOrder = openStrokeOrder;
	window.setupStrokeOrderViewer = setupStrokeOrderViewer;
}());
