"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentGradeAnalyzer = void 0;
class StudentGradeAnalyzer {
    constructor() {
        this.students = [];
    }
    addStudent(student) {
        this.students.push(student);
    }
    getStudent(uniqueID) {
        return this.students.find(student => student.uniqueID === uniqueID);
    }
    averageGrade(grades) {
        const total = grades.reduce((acc, grade) => acc + grade, 0);
        return grades.length ? total / grades.length : 0;
    }
    calculateOverallAverage() {
        if (this.students.length === 0)
            return 0;
        const totalAverage = this.students.reduce((acc, student) => acc + this.averageGrade(student.grades), 0);
        return totalAverage / this.students.length;
    }
    findTopStudent() {
        if (this.students.length === 0)
            return undefined;
        return this.students.reduce((topStudent, currentStudent) => {
            const topAverage = this.averageGrade(topStudent.grades);
            const currentAverage = this.averageGrade(currentStudent.grades);
            return currentAverage > topAverage ? currentStudent : topStudent;
        }, this.students[0]);
    }
    getPassingStudents() {
        return this.students.filter(student => this.averageGrade(student.grades) >= 60);
    }
}
exports.StudentGradeAnalyzer = StudentGradeAnalyzer;
