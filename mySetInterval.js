function mySetInterval(callback, delay) {
    let timerId = {};
    let active = true;

    function tick() {
        if (!active) return;
        callback();
        timerId.timeout = setTimeout(tick, delay);
    }

    timerId.timeout = setTimeout(tick, delay);

    return timerId;
}

function myClearInterval(id) {
    if (id && id.timeout) {
        clearTimeout(id.timeout);
    }
}