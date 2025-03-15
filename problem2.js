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

const filePath = "./lipsum_1.txt";
const filenamesPath = "./filenames.txt";

// Function to read a file
function readFileData(filePath) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            fs.readFile(filePath, "utf8", (err, data) => {
                if (err) {
                    return console.log("Error in Reading the Data : "+err.message);
                }
                console.log("Reading Data Success");
                resolve(data);
            });
        }, 2000);
    });
}

// Function to write data into a file
function writeDataIntoFile(destination, updatedData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            fs.writeFile(destination, updatedData, (err) => {
                if (err) {
                    return console.log("Error in reading the Data : "+err.message);
                }
                resolve(`Successfully Written to ${destination}`);
            });
        }, 2000);
    });
}

// Function to append filenames to filenames.txt
function appendToFilenames(fileName) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            fs.appendFile(filenamesPath, fileName + "\n", (err) => {
                if (err) {
                    return console.log("Error in Reading the Information :"+err.message);
                }
                resolve(`Successfully added ${fileName} to filenames.txt`);
            });
        }, 2000);
    }, 2000);
}

module.exports = {
    readFileData,
    writeDataIntoFile,
    appendToFilenames
};
