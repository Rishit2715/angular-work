export interface User{
    name: string;
    email: string;
    dob: String;
    gender: 'male' | 'female';
    highestEducation: 'Diploma' | 'Graduate' | 'Post-Graduate' | 'Doctorate';
    skills: string[];
}