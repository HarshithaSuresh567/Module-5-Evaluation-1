function runSequential(tasks, delay) {
    return new Promise(async (resolve, reject) => {
        const reuslts = [];

        for (let i = 0; i < tasks.length; i++) {
            try {
                const result = await tasks[i]();
                reuslts.push(result);

                if (i < tasks.length - 1) {
                    await new Promise(res => setTimeout(res, delay));
                }
            } catch (error) {
                reject(error);
                return;
            }
        }
        resolve(results);
    });
}