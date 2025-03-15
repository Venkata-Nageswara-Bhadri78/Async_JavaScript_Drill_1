const { creatingDirectory, createJSONFiles, deleteJSONFiles, deleteDirectory } = require("../problem1.js");
const filePath = "./JSONData";

console.log("Creating Directory ...");
creatingDirectory(filePath).then((res) => {
    console.log("Sucessfully Created Directory");
    console.log();
    console.log("Creating JSON Files...");
    createJSONFiles(filePath, 5).then((res) => {
        console.log("Created JSON Files Sucessfully");
        console.log();
        console.log("Deleting JSON Files ...");
        deleteJSONFiles(filePath).then((res) => {
            console.log("JSON Files Deleted Sucessfully");
            console.log();
            console.log("Deleting the Directory...")
            deleteDirectory(filePath).then((res) => {
                console.log("Deleted Directory Sucessfully");
            });
        });
    });
});

/*
creatingDirectory(filePath, (err) => {
    if (err) {
        return console.log(`Error in creating directory: ${err}`);
    }
    console.log("Created the directory");

    createJSONFiles(filePath, 6, (err) => {
        if (err) {
            return console.log(`Error in creating JSON files: ${err}`);
        }
        console.log("Successfully created the JSON files");

        deleteJSONFiles(filePath, (err) => {
            if (err) {
                return console.log(`Error in deleting JSON files: ${err}`);
            }
            console.log("Deleted JSON files successfully");

            deleteDirectory(filePath, (err) => {
                if (err) {
                    return console.log(`Error in deleting directory: ${err}`);
                }
                console.log("Successfully deleted the entire directory");
            });
        });
    });
});
*/