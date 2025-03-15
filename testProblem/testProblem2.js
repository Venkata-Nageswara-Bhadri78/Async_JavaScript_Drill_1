const { readFileData, writeDataIntoFile, appendToFilenames } = require("../problem2.js");
const filePath = "./lipsum_1.txt";

console.log("Reading Original File Data ....");
readFileData(filePath).then((res) => {
    console.log("Data Reading Sucess");
    let answer = res.toUpperCase();
    const upperCaseFile = "./uppercase.txt";
    console.log("Writing Uppercase Data into the file....");
    writeDataIntoFile(upperCaseFile, answer).then((res) => {
        console.log("Writing UpperCase Data Sucess");
        appendToFilenames(upperCaseFile).then((res) => {
            console.log("filename.txt stored with Upper cases");
            console.log("Reading Upper Case Data....")
            readFileData(upperCaseFile).then((res) => {
                console.log("Reading Uppcase data Sucess");
                const lowerCaseData = res.toLowerCase().split(". ").join(".\n");
                const lowerCaseFile = "./lowercase.txt";
                console.log("Writing Data Into the File...");
                writeDataIntoFile(lowerCaseFile, lowerCaseData).then((res) => {
                    console.log("Step 3: Lowercase file written.");
                    appendToFilenames(lowerCaseFile).then((res) => {
                        console.log("SUCESS");
                    })
                });
            })
        });
    });
});

/*
readFileData(filePath, (err, data) => {
    if (err) return console.log("Error reading file:", err.message);
    console.log("Step 1: Read original file success.");
    const upperCaseData = data.toUpperCase();
    const upperCaseFile = "./Async_JS_Drill1/uppercase.txt";

    writeDataIntoFile(upperCaseFile, upperCaseData, (err) => {
        if (err) return console.log("Error writing uppercase file:", err.message);
        console.log("Step 2: Uppercase file written.");

        appendToFilenames(upperCaseFile, (err) => {
            if (err) return console.log("Error writing to filenames.txt:", err.message);
            console.log("Filename stored for uppercase file.");

            readFileData(upperCaseFile, (err, upperData) => {
                if (err) return console.log("Error reading uppercase file:", err.message);
                console.log("Step 3: Read uppercase file success.");

                const lowerCaseData = upperData.toLowerCase().split(". ").join(".\n");
                const lowerCaseFile = "./Async_JS_Drill1/lowercase.txt";

                writeDataIntoFile(lowerCaseFile, lowerCaseData, (err) => {
                    if (err) return console.log("Error writing lowercase file:", err.message);
                    console.log("Step 3: Lowercase file written.");

                    appendToFilenames(lowerCaseFile, (err) => {
                        if (err) return console.log("Error writing to filenames.txt:", err.message);
                        console.log("Filename stored for lowercase file.");
                    });
                });
            });
        });
    });
});

*/
