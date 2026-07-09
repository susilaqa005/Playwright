/*Conditional Statements

Learning Objective: Learn if-else and switch case

Assignment Details:
Create and call two JavaScript functions: `launchBrowser` with `if-else` for browser launch messages, and `runTests` with `switch` for test type messages.

Assignment Requirements:
Create two functions : launchBrowser, runTests where,
a) launchBrowser need to take input as browserName (string) and do not return any
- use if-else (chrome or otherwise)
- Print the value
b) runTests need to take input as testType (string) and do not return any
- use switch case (smoke, sanity, regression, default (smoke))
- Print the values
Call that function from the javascript

Hints to Solve:
For `launchBrowser`, use `if-else` to check if `browserName` is "chrome" and print accordingly. For `runTests`, use a `switch` statement to handle different `testType` values, including a default case.

Expected Outcome:
Upon completion, you should be able to: - Understand and implement different conditional statements using Javascript
*/

function launchBrowser(browserName) {

    if (browserName == "chrome") {

        console.log("Chrome has launched successfully");
        
        
    } else {
        console.log("Chrome isn't launched yet");
        
    }
    
}

function runTests(testType) {

    switch (testType) {
        case "Smoke":
            console.log("Smoke Suite is Running");
            break;
        case "Sanity":
            console.log("Sanity Suite is Running");
            break;
        case "Regression":
            console.log("Regression Suite is Running");
            break;                
        default:
            console.log("No Suite is triggered yet");
            break;
    }
    
}

launchBrowser("chrome")
runTests("Regression")

launchBrowser("dummy")
runTests("dummy")