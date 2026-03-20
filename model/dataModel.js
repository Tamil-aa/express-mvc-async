function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data from Model ");
        }, 2000);
    });
}

module.exports = { fetchData };