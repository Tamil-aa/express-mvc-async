const { fetchData } = require("../model/dataModel");

// async/await
const getData = async (req, res) => {
    try {
        const data = await fetchData();
        res.send(data);
    } catch (error) {
        res.status(500).send("Error occurred");
    }
};

// Promise (without await)
const getDataPromise = (req, res) => {
    fetchData()
        .then(data => res.send(data))
        .catch(err => res.status(500).send("Error"));
};

module.exports = {
    getData,
    getDataPromise
};