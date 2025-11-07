export interface StudentResponse{
    id: number;
    name: string;
    email: string;
    age: number | null;
  
}


export interface StudentRequest{
    name: string;
    email: string;
    age: number | null;
}


//local aliases
export type Student = StudentResponse;
export type NewStudent = StudentRequest;