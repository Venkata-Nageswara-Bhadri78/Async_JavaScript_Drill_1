const fs = require('fs');
const path = require('path');

let filePath = './JSONData';

function creatingDirectory(filePath, callback) {
    fs.mkdir(filePath, { recursive: true }, (err) => {
        if (err) {
            return callback(`Error in creating directory: ${err.message}`);
        }
        console.log(`Successfully created directory: ${filePath}`);
        callback(null);
    });
}

function createJSONFiles(filePath, numOfFiles, callback) {
    if (numOfFiles === 0) {
        return callback(null);
    }

    let filesCreated = 0;
    for (let i = 1; i <= numOfFiles; i++) {
        let newFilePath = path.join(filePath, `file_${i}.json`);
        let randomData = { name: "Shambu", Class: "12th", Maths: 21 };

        fs.writeFile(newFilePath, JSON.stringify(randomData, null, 2), (err) => {
            if (err) {
                return callback(`Error in creating file: ${err.message}`);
            }
            console.log(`File Created: ${newFilePath}`);
            filesCreated++;

            if (filesCreated === numOfFiles) {
                callback(null);
            }
        });
    }
}

function deleteJSONFiles(filePath, callback) {
    fs.readdir(filePath, (err, files) => {
        if (err) {
            return callback(`Error reading directory: ${err.message}`);
        }

        if (files.length === 0) {
            console.log("No files found to delete.");
            return callback(null);
        }

        let filesDeleted = 0;

        files.forEach(file => {
            const fileToDelete = path.join(filePath, file);
            fs.unlink(fileToDelete, (err) => {
                if (err) {
                    return callback(`Error deleting file ${file}: ${err.message}`);
                }
                console.log(`Deleted: ${fileToDelete}`);
                filesDeleted++;

                if (filesDeleted === files.length) {
                    callback(null);
                }
            });
        });
    });
}

function deleteDirectory(filePath, callback) {
    fs.rm(filePath, { recursive: true, force: true }, (err) => {
        if (err) {
            return callback(`Error in deleting the directory: ${err.message}`);
        }
        console.log("Successfully deleted the directory.");
        callback(null);
    });
}

module.exports = {
    creatingDirectory,
    createJSONFiles,
    deleteJSONFiles,
    deleteDirectory
};
