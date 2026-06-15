# Student Grade Calculator

This project includes two versions of a student grade calculator:

1. `src/StudentGradeCalculator.java` - Java console application that:
   - asks for the number of subjects
   - accepts marks out of 100 for each subject
   - validates input for values between 0 and 100
   - calculates total marks, average percentage, and grade
   - displays a user-friendly summary

2. `index.html`, `styles.css`, `script.js` - modern responsive web app that:
   - allows dynamic subject entry
   - validates marks between 0 and 100
   - calculates total marks, average percentage, and grade
   - displays an attractive grade card

## Run the Java app

1. Open a terminal in the project root.
2. Compile:
   ```powershell
   javac src\StudentGradeCalculator.java
   ```
3. Run:
   ```powershell
   java -cp src StudentGradeCalculator
   ```

## Run the web app

Open `index.html` in a browser or serve the folder with a local web server.
