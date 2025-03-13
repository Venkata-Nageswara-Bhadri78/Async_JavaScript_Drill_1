/*
    Problem 2:
    Using callbacks and the fs module's asynchronous functions, do the following:
        1. Read the given file lipsum.txt
        2. Convert the content to uppercase & write to a new file. Store the name of the new file in filenames.txt
        3. Read the new file and convert it to lower case. Then split the contents into sentences. Then write it to a new file. Store the name of the new file in filenames.txt
        4. Read the new files, sort the content, write it out to a new file. Store the name of the new file in filenames.txt
        5. Read the contents of filenames.txt and delete all the new files that are mentioned in that list simultaneously.
*/

const fs = require("fs");
const path = require("path");

const filePath = "./Async_JS_Drill1/lipsum_1.txt";
const filenamesPath = "./Async_JS_Drill1/filenames.txt";

// Function to read a file
function readFileData(filePath, callback) {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return callback(err); // Pass the error to the callback instead of logging it
        }
        console.log("Reading Data Success");
        callback(null, data);
    });
}

// Function to write data into a file
function writeDataIntoFile(destination, updatedData, callback) {
    fs.writeFile(destination, updatedData, (err) => {
        if (err) {
            return callback(err);
        }
        console.log(`Successfully Written to ${destination}`);
        callback(null);
    });
}

// Function to append filenames to filenames.txt
function appendToFilenames(fileName, callback) {
    fs.appendFile(filenamesPath, fileName + "\n", (err) => {
        if (err) {
            return callback(err);
        }
        console.log(`Successfully added ${fileName} to filenames.txt`);
        callback(null);
    });
}

module.exports = {
    readFileData,
    writeDataIntoFile,
    appendToFilenames
};
