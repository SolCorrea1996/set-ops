# Set Operations Assignment

In this assignment I produced a Write a JS application to perform the common set operations specified for *integer* sets only: union, intersection, difference. Use an Array to store the intermediate
results and return (not output) it from functions that implement each operation.   

# Instructions

Run this assignment by using node and providing an optional argument with the users name e.g. `node sets.js`(does mean a default output with respective answer) or `node sets.js --union SET1 SET2`as
the same with "difference" and intersection.


THIS A EXAMPLE
In terms of program interaction, please implement the following command line interface:

NAME

sets.js - Performs common set operations on for integers

SYNOPSIS

sets.js [OPTION]

OPTIONS

-u SET1 SET2, --union SET1 SET2

Outputs a set in Array form of elements in Number form that are either in SET1 or SET2

-i SET1 SET2, --intersection SET1 SET2

Outputs a set in Array form of elements in Number form that are in *both* SET1 and SET2

-d SET1 SET2, --difference SET1 SET2

Outputs a set in Array form of elements in Number form that are in SET1 unless they are in SET2

-h, --help

Output a usage message and exit.

EXIT STATUS

Normally the program should exit with a status of 0 if no errors have occured, if an error occured such as invalid set data the process will exit with a status of 1.

EXAMPLES



Example 1:

Execute:

nodejs sets.js

Output:

Error, no arguments specified please use -h or --help for usage information.



Example 2:

Execute:

nodejs sets.js --union "1,2,3" "3,4"

Output:

[ 1, 2, 3, 4 ]

SOLANGE CORREA - correaholguins2@winthrop.edu
