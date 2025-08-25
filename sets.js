/*I COMPLETED THE DOCUMENTATION FROM MY ASSIGNMENT WITH THEIR RESPECTIVE INFORMATION
Class: CSCI390
Assignment: Set Operations
Author: Solange Correa
Date: 10-11-2024
This is assignment SET Operations by "node sets.js" give back as result a set depends which operations we are working on it, in this case does mean Union, Intersection and Difference. 
but if "node sets.js"  give back as response a Default answer plus we throw an Error. 
*/
//sets.js

// Function to convert a string like "1,2,3" into an array of numbers
function convertStringToSet(inputStr) {
    var numArray = []; //Using 'var' for function-level scope to store the numbers
    let elements = inputStr.split(',');  // Using 'let' for block-level scope to split the input string into individual elements

    //Loop through each element in the split array
    for (let k = 0; k < elements.length; k++) {
        let cleanValue = elements[k].trim();  // Remove any extra spaces from the current element
        let numValue = parseInt(cleanValue, 10);  // Convert the cleaned string value into an integer

	//check if the conversion was successful(i.e, not NaN), then add the array
        if (!isNaN(numValue)) {
            numArray.push(numValue); //Add the valid numeric value to the numArray
        }
    }

    return numArray;  // Return the array with valid numbers
}

// Function to handle the union of two number sets
function unionOfSets(firstSet, secondSet) {
    var unionArray = [...firstSet];  // Start with a copy of all elements from firstSet

    //Loop through each element in the first array
    for (let i = 0; i < secondSet.length; i++) {
	//If the element is not already in the Union array, add it
        if (unionArray.indexOf(secondSet[i]) === -1) {  // Add only unique values from secondSet
            unionArray.push(secondSet[i]);
        }
    }
    return unionArray;  // Return the union result
}

// Function to find the intersection of two sets
function intersectSets(firstSet, secondSet) {
    var commonElements = []; //Initialize an empty array to store common elements

    //Loop through each element in the first array
    for (let j = 0; j < firstSet.length; j++) {
	//If the element is also in the second array, add it to the common elements array
        if (secondSet.indexOf(firstSet[j]) !== -1) {  // Check if secondSet contains elements from firstSet
            commonElements.push(firstSet[j]);
        }
    }

    return commonElements;  // Return the intersection of both sets
}

// Function to compute the difference between two sets (firstSet - secondSet)
function differenceBetweenSets(firstSet, secondSet) {
    var differenceElements = [];

    //Loop through each element in the first array
    for (var l = 0; l < firstSet.length; l++) {
        if (secondSet.indexOf(firstSet[l]) === -1) {  // Keep elements in firstSet not in secondSet
            differenceElements.push(firstSet[l]);
        }
    }

    return differenceElements;  // Return the difference of both sets
}

//Main function to handle command-line input and perform the appropriate set Operation
function execute() {
    let userInput = process.argv.slice(2);  // Using 'let' for variables limited to this function scope, extracting command-line arguments

    // Display help information if requested
    if (userInput.indexOf('-h') !== -1 || userInput.indexOf('--help') !== -1) {
        console.log('Usage: node sets.js [COMMAND] "SET_A" "SET_B"');
        console.log('Commands:');
        console.log('  -u, --union          Calculate the union of SET_A and SET_B');
        console.log('  -i, --intersection   Calculate the intersection of SET_A and SET_B');
        console.log('  -d, --difference     Calculate the difference of SET_A and SET_B');
        console.log('  -h, --help           Show this help message');
        return; //Exit the help display without performing further operations
    }

    // Error handling for insufficient arguments
    if (userInput.length < 3) {
        console.error('Error: Missing arguments. Refer to -h or --help for usage details.');
        process.exit(1); //Exit the program with an error status
    }

    var action = userInput[0];  //Using 'var' for the operation to perform (union, intersection, or difference)
    let setA = convertStringToSet(userInput[1]);  // Convert first input string to an array of numbers
    let setB = convertStringToSet(userInput[2]);  // Convert second input string to an array of numbers

    var resultSet; //Using 'var' to declare the result variable that will store the final operation result

    // Determine which set operation to perform  based on user input
    switch (action) {
        case '-u':
        case '--union':
            resultSet = unionOfSets(setA, setB);  // Perform the union operation
            break;
        case '-i':
        case '--intersection':
            resultSet = intersectSets(setA, setB);  // Perform the intersection operation
            break;
        case '-d':
        case '--difference':
            resultSet = differenceBetweenSets(setA, setB);  // Perform the difference operation
            break;
        default:
            console.error('Error:Invalid operation command. Use -h or --help to see for valid options.');
            process.exit(1); //Exit the program with an error status if an invalid command  is given
    }

    console.log(resultSet);  // Display the set operation to the user
    process.exit(0);  //Exit the program successfully
}

execute(); // Start the program by calling the execute function


