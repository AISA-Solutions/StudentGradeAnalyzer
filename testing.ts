import { StudentGradeAnalyzer, Student } from './index';
import * as fs from 'fs';
import * as path from 'path';

const firstNames = [
    'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
    'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
    'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
    'Matthew', 'Betty', 'Anthony', 'Margaret', 'Donald', 'Sandra', 'Mark', 'Ashley',
    'Paul', 'Dorothy', 'Steven', 'Emily', 'Andrew', 'Emma', 'Kenneth', 'Olivia'
];

const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
    'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
    'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
    'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores'
];

function getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomStudent(id: number): Student {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    

    const grades = Array.from({ length: 5 }, () => getRandomInt(0, 100));

    return {
        uniqueID: `STU${id.toString().padStart(3, '0')}`,
        name: `${firstName} ${lastName}`,
        grades: grades
    };
}

function formatGrade(grade: number): string {
    return grade.toFixed(2);
}

function getTimestamp(): string {
    const now = new Date();
    return now.toISOString()
        .replace(/:/g, '-')
        .replace(/\..+/, '')
        .replace('T', '_');
}
//makes the file
function writeStudentDataToFile(
    students: Student[],
    analyzer: StudentGradeAnalyzer
): void {
    const filename = path.join(__dirname, 'data.txt');
    
    const content = students.map(student => {
        const average = analyzer.averageGrade(student.grades);
        return `${student.name}, ${student.uniqueID}, ${formatGrade(average)}%, [${student.grades.join(', ')}]`;
    }).join('\n');

    fs.writeFileSync(filename, content, 'utf8');
    console.log(`\nStudent list has been saved to: ${filename}`);
}

function runAnalyzerTest() {
    const analyzer = new StudentGradeAnalyzer();
    const allStudents: Student[] = [];

 // lowk change num for more / less students gotta run tsc; node testing.js 
    for (let i = 1; i <= 50; i++) {
        const student = generateRandomStudent(i);
        analyzer.addStudent(student);
        allStudents.push(student);
    }


    console.log(`Average grade of all students: ${formatGrade(analyzer.calculateOverallAverage())}%`);
    

    const topStudent = analyzer.findTopStudent();
    if (topStudent) {
        console.log(`Top student: ${topStudent.name}`);
    }


    const passingStudents = analyzer.getPassingStudents();
    console.log('Students who passed:');
    passingStudents.forEach(student => {
        console.log(student.name);
    });


    writeStudentDataToFile(allStudents, analyzer);
    
    console.log('\n' + '='.repeat(50));
}
runAnalyzerTest();