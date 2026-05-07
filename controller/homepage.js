const path = require("path");

let homepage = (req, res) => {

  try {

    res.sendFile(
      path.join(__dirname, "../public/home.html")
    );

  } catch (error) {

    console.log("something error on homepage", error);

  }

};

module.exports = homepage;