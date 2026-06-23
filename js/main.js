const timeEl = document.querySelector('.time');

const TOTAL = 1 * 60 + 59; // 01:59
let totalSeconds = TOTAL;

const timer = setInterval(() => {
	if (totalSeconds <= 0) {
		totalSeconds = TOTAL;
	}

	totalSeconds--;

	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;

	timeEl.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}, 1000);
