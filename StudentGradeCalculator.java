import java.util.Scanner;

public class StudentGradeCalculator {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int subjectCount = getSubjectCount(scanner);
        int[] marks = getMarks(scanner, subjectCount);

        int totalMarks = calculateTotal(marks);
        double averagePercentage = calculateAverage(totalMarks, subjectCount);
        String grade = getGrade(averagePercentage);

        displayResults(totalMarks, averagePercentage, grade, subjectCount);
        scanner.close();
    }

    private static int getSubjectCount(Scanner scanner) {
        int count;
        while (true) {
            System.out.print("Enter the number of subjects: ");
            if (!scanner.hasNextInt()) {
                System.out.println("Please enter a valid whole number.");
                scanner.nextLine();
                continue;
            }
            count = scanner.nextInt();
            scanner.nextLine();
            if (count < 1) {
                System.out.println("You must enter at least one subject.");
            } else {
                break;
            }
        }
        return count;
    }

    private static int[] getMarks(Scanner scanner, int subjectCount) {
        int[] marks = new int[subjectCount];

        for (int i = 0; i < subjectCount; i++) {
            marks[i] = getValidMark(scanner, i + 1);
        }
        return marks;
    }

    private static int getValidMark(Scanner scanner, int subjectNumber) {
        int mark;
        while (true) {
            System.out.printf("Enter marks for subject %d (0 - 100): ", subjectNumber);
            if (!scanner.hasNextInt()) {
                System.out.println("Please enter a numeric value.");
                scanner.nextLine();
                continue;
            }
            mark = scanner.nextInt();
            scanner.nextLine();
            if (mark < 0 || mark > 100) {
                System.out.println("Mark must be between 0 and 100.");
            } else {
                break;
            }
        }
        return mark;
    }

    private static int calculateTotal(int[] marks) {
        int total = 0;
        for (int mark : marks) {
            total += mark;
        }
        return total;
    }

    private static double calculateAverage(int totalMarks, int subjectCount) {
        return (double) totalMarks / subjectCount;
    }

    private static String getGrade(double average) {
        if (average >= 90) {
            return "A+";
        }
        if (average >= 80) {
            return "A";
        }
        if (average >= 70) {
            return "B";
        }
        if (average >= 60) {
            return "C";
        }
        if (average >= 50) {
            return "D";
        }
        return "F";
    }

    private static void displayResults(int totalMarks, double averagePercentage, String grade, int subjectCount) {
        System.out.println("\n=== Student Grade Summary ===");
        System.out.printf("Total Marks: %d / %d%n", totalMarks, subjectCount * 100);
        System.out.printf("Average Percentage: %.2f%%%n", averagePercentage);
        System.out.println("Grade: " + grade);
    }
}
