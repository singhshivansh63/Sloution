function solution(D) {
    // Days mapping
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let result = {};

    // Step 1: Sum values grouped by weekday
    for (let dateStr in D) {
        let date = new Date(dateStr);
        let dayName = days[date.getDay()];
        result[dayName] = (result[dayName] || 0) + D[dateStr];
    }

    // Step 2: Fill missing days with average of prev and next
    for (let i = 0; i < days.length; i++) {
        let day = days[i];
        if (result[day] === undefined) {
            let prevIndex = (i - 1 + 7) % 7;
            let nextIndex = (i + 1) % 7;

            // Move forward until next existing day
            while (result[days[nextIndex]] === undefined) {
                nextIndex = (nextIndex + 1) % 7;
            }

            // Move backward until prev existing day
            while (result[days[prevIndex]] === undefined) {
                prevIndex = (prevIndex - 1 + 7) % 7;
            }

            result[day] = Math.round(
    (result[days[prevIndex]] + result[days[nextIndex]]) / 2
);

        }
    }

    return result;
}

// ✅ Example Test Cases
const input1 = {
    "2020-01-01": 4,
    "2020-01-02": 4,
    "2020-01-03": 6,
    "2020-01-04": 8,
    "2020-01-05": 2,
    "2020-01-06": -6,
    "2020-01-07": 2,
    "2020-01-08": -2
};

const input2 = {
    "2020-01-01": 6,
    "2020-01-04": 12,
    "2020-01-05": 14,
    "2020-01-06": 2,
    "2020-01-07": 4
};

console.log("Output 1:", solution(input1));
console.log("Output 2:", solution(input2));

/*
Expected Output:
Output 1: { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 }
Output 2: { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 }
*/
