export interface Student {
    uniqueID: string;
    name: string;
    grades: number[];
}
// camel case on top !!!! pascal case on bottom !!!!
export class StudentGradeAnalyzer {
    private students: Student[] = [];

    addStudent(student: Student): void {
        this.students.push(student);
    }

    getStudent(uniqueID: string): Student | undefined {
        return this.students.find(student => student.uniqueID === uniqueID);
    }

    averageGrade(grades: number[]): number {
        const total = grades.reduce((acc, grade) => acc + grade, 0);
        return grades.length ? total / grades.length : 0;
    }

    calculateOverallAverage(): number {
        if (this.students.length === 0) return 0;
        const totalAverage = this.students.reduce((acc, student) => 
            acc + this.averageGrade(student.grades), 0);
        return totalAverage / this.students.length;
    }

    findTopStudent(): Student | undefined {
        if (this.students.length === 0) return undefined;
        
        return this.students.reduce((topStudent, currentStudent) => {
            const topAverage = this.averageGrade(topStudent.grades);
            const currentAverage = this.averageGrade(currentStudent.grades);
            return currentAverage > topAverage ? currentStudent : topStudent;
        }, this.students[0]);
    }

    getPassingStudents(): Student[] {
        return this.students.filter(student => 
            this.averageGrade(student.grades) >= 60
        );
    }
}

console.log()