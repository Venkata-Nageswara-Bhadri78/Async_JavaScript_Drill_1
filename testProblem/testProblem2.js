const { readFileData, writeDataIntoFile, appendToFilenames } = require("../problem2.js");
const filePath = "./Async_JS_Drill1/lipsum_1.txt";

readFileData(filePath, (err, data) => {
    if (err) return console.log("Error reading file:", err.message);
    console.log("Step 1: Read original file success.");

    // Step 2: Convert to uppercase and write to a new file
    const upperCaseData = data.toUpperCase();
    const upperCaseFile = "./Async_JS_Drill1/uppercase.txt";

    writeDataIntoFile(upperCaseFile, upperCaseData, (err) => {
        if (err) return console.log("Error writing uppercase file:", err.message);
        console.log("Step 2: Uppercase file written.");

        // Store the filename in filenames.txt
        appendToFilenames(upperCaseFile, (err) => {
            if (err) return console.log("Error writing to filenames.txt:", err.message);
            console.log("Filename stored for uppercase file.");

            // Step 3: Read the uppercase file, convert to lowercase, and split into sentences
            readFileData(upperCaseFile, (err, upperData) => {
                if (err) return console.log("Error reading uppercase file:", err.message);
                console.log("Step 3: Read uppercase file success.");

                const lowerCaseData = upperData.toLowerCase().split(". ").join(".\n");
                const lowerCaseFile = "./Async_JS_Drill1/lowercase.txt";

                writeDataIntoFile(lowerCaseFile, lowerCaseData, (err) => {
                    if (err) return console.log("Error writing lowercase file:", err.message);
                    console.log("Step 3: Lowercase file written.");

                    // Store the filename in filenames.txt
                    appendToFilenames(lowerCaseFile, (err) => {
                        if (err) return console.log("Error writing to filenames.txt:", err.message);
                        console.log("Filename stored for lowercase file.");
                    });
                });
            });
        });
    });
});
