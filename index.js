/* Python Implementation, comment out js implementaion below before running

    const spawn = require("child_process").spawn;
    // you can add arguments with spawn('python',["path/to/script.py", arg1, arg2, ...])
    const pythonProcess = spawn('python',["database_manager.py"]);

*/

const sqlite3 = require("sqlite3").verbose(); // Loads the SQLite3 module
const db = new sqlite3.Database("database/data_source.db"); // Opens the database

let myString = "[\n"; // Starts the JSON array
db.all("SELECT * FROM Music", function (err, rows) { // Retrieves all records from the extension table
  let myCounter = 0; // Initialises the record counter
  rows.forEach(function (row) { // Loops through each database record
    // console.log(row.extID + ": " + row.name + ": " + row.hyperlink + ": " + row.about + ": " + row.image + ": " + row.language); // Displays records for debugging if uncommented
    myString = // Updates the JSON string
      myString + // Keeps the existing JSON data
      '{\n"songID":' + // Creates the ID property
      row.songID + // Retrieves the ID from the database
      ',\n"name":"' + // Creates the name property
      row.name + // Retrieves the name
      '",\n"album":"' + // Creates the album property
      row.album + // Retrieves the album
      '",\n"artist":"' + // Creates the artist property
      row.artist + // Retrieves the artist
      '",\n"genre":"' + // Creates the genre property
      row.genre + // Retrieves the genre
      '",\n"length":"' + // Creates the length property
      row.length + // Retrieves the length
      '",\n"release":"' + // Creates the release property
      row.release + // Retrieves the release
      '",\n"about":"' + // Creates the about property
      row.about + // Retrieves the about
      '",\n"rating":' + // Creates the rating property
      row.rating + // Retrieves the rating
      '",\n"image":"' + // Creates the image property
      row.image; // Retrieves the image
    myCounter++; // Increases the record counter by 1
    if (myCounter == rows.length) { // Checks if this is the last record
      myString = myString + '"\n}\n'; // Closes the last JSON object
    } else {  // If there are more records
      myString = myString + '"\n},\n'; // Closes the object and adds a comma
    } // Ends the IF statement
  }); // Ends the loop

  // console.log(myString); // Displays the JSON string if uncommented
  var fs = require("fs"); // Loads the file system module
  fs.writeFile("public/frontEndData.json", myString + "]", function (err) { // Completes and saves the JSON array
    if (err) {  // Checks for a file-writing error
      console.log(err); // Displays the error in the terminal
    } // Ends the IF statement
  }); // Ends the file-writing function
}); // Ends the database query function

const express = require("express");  // Loads the Express module
const path = require("path"); // Loads the file path module
const app = express(); // Creates the Express application
app.use(express.static(path.join(__dirname, "public"))); // Makes public files accessible to the browser
let bodyParser = require("body-parser"); // Loads the body-parser module
app.use(bodyParser.urlencoded({ extended: false })); // Processes submitted form data

app.get("/", function (req, res) { // Handles requests for the homepage
  res.sendFile(path.join(__dirname, "public/index.html")); // Sends the homepage to the browser
  res.sendFile(path.join(__dirname, "public/add.html")); // Attempts to send a second page (should be removed)
}); // Ends the GET route

app.post("/add.html", function (req, res) { // Handles mailing list form submissions
  db.serialize(() => { // Runs database operations sequentially
    db.run( // Executes an SQL statement
      "INSERT INTO contact_list(email,name) VALUES(?,?)", // Inserts a new contact into the database
      [req.body.email, req.body.name], // Supplies the values entered in the form
      function (err) { // Runs after the INSERT operation
        if (err) { // Checks for a database error
          return console.log(err.message); // Displays the error and exits the callback
        } // Ends the IF statement
        res.send( // Sends a confirmation message to the browser
          "Thank you " + // Starts the confirmation message
          req.body.name + // Adds the submitted name
          " we have added your email " + // Continues the message
          req.body.email + // Adds the submitted email
          " to our distribution list." // Completes the message
        ); // Ends the response
      } // Ends the callback function
    ); // Ends the SQL operation
  }); // Ends the serialised database operations
}); // Ends the POST route

app.listen(5000, () => // Starts the server on port 5000
  console.log( // Displays a message in the terminal
    "Server is running on Port 3000, visit http://localhost:3000/ or http://127.0.0.1:3000 to access your website" // Port number in this message needs correcting
  ) // Ends the console message
); // Ends the server setup
