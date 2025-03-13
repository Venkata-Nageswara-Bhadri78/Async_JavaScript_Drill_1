const { creatingDirectory, createJSONFiles, deleteJSONFiles, deleteDirectory } = require("../problem1.js");
const filePath = "./JSONData";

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
