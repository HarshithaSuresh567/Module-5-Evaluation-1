function createCountdown(seconds, onTick, onComplete) {
    let remaining = seconds;
    let startTime = null;
    let timer = null;
    let paused = false;

    function tick() {
        const now = Date.now();
        const elapsed = Math.floor((now - startTime) / 1000);
        const newRemaining = seconds - elapsed;

        if (newRemaining !== remaining) {
            remaining = newRemaining;
            if (remaining > 0) {
                onTick(remaining);
            }
        }

        if (remaining <= 0) {
            clearTimeout(timer);
            onComplete();
            return;
        }

        timer = setTimeout(tick, 200);
    }

    function start() {
        startTime = Date.now();
        timer = setTimeout(tick, 200);
    }

    function pause() {
        if (!paused) {
            paused = true;
            clearTimeout(timer);
            seconds = remaining;
        }
    }

    function resume() {
        if (paused) {
            paused = false;
            start();
        }
    }
    start();

    return {
        pause,
        resume
    };
}