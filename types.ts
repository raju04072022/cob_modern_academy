import { ReactNode } from "react";

export type AddressDTO={
   village:string,
    po:string,
    ps:string,
    district:string,
    pin:string,
    state:string,
    country:string,
}
export type StudentDTO={
  student_code:string,
  reg_id:string,
  name:string,
  gender:string,
  dob?:string,
  current_class:string,
  section?:string,
  rollno:string,
  father_name?:string,
  mother_name?:string,
  dueFees?:string,
  monthly_fees:string,
  registration_fees:string,
  _id?:string,
  phone:string,
  address?:AddressDTO,
  remarks?:string,
  height?:string,
  weight?:string,
  kanyashree_id?:string,
  aikyashree_id?:string,
  profileImage?:string,
  admission_date?:string,
}
export type CandidateDTO={
    name:string,
    dob?:string,
    _id:string,
    phone:string,
    father_name?:string,
    father_ocupation?:string,
    mother_ocupation?:string,
    family_income?:string,
    mother_name?:string,
    address:AddressDTO,
    school:string,
    marks:string,
    class:string,
    gender?:string
  };

export type MandatoryDTO={
  sub:string,
  theory:number|string,
  oral:number|string,
  max_theory:number|string,
  max_oral:number|string,
}
export type AdditionalDTO={
   sub:string,
  marks:number|string,
  max:number|string,
}
export type SUBDTO={
 subject:string,
 terms:{internal:number, summative:number, internal_max:number, summative_max:number} [],
}
export interface NavLink{
    id:number,
    title:string,
    url:string
    icon:ReactNode
}
export interface TeacherDTO{
  name:string,
  gender:string,
  email:string,
  phone:string,
  monthly_salary:string,
  due_salary:number,
  _id:string,
  address?:string,
  qualification?:string,
  profileImage?:string,
  remarks?:string,
  subject?:string,
}

export type PaymentDTO={
    _id?:string,
    studentId?:string,
    teacherId?:string,
    teacher_name?:string,
    teacher_email: string,
    student_name?:string,
    student_class?:string,
    student_roll?:string,
    student_code?:string,
    pay_month:string,
    monthly_fees:string,
    paid_amount:string,
    due_fees:string,
    pay_date:string,
    received_by:string,
    receipt_no:string,
    additional_fees?:string,
    additional_fees_description?:string,
    father_name?:string, 
    reg_id?:string,
    phone?:string,
    address?:string,
    layoff_amount?:string,
    payment_mode?:string,
    payment_id?:string,
}
export type NotificationDTO={
  _id?:string
  name:string
  phone:string
  message:string
  createdAt?: string,
  read?:boolean,
}
export type DeleteHistoryDTO = {
  _id?: string
  title: string
  description: string
  deleted_by: string
  createdAt?: string
}
export interface NoticeItem {
  _id: string
  title: string
  date: string
  file?: string
}
export type ManagingUserDTO={
  name:string,
  email:string,
  phone:string,
  role:string,
  gender:string,
  _id?:string,
  address:string,
}
export type Topper = {
  _id: string;
  name: string;
  class: string;
  marks: string;
  description: string;
  image: string;
};
export interface EventItem {
  _id: string
  title: string
  name?: string
  description: string
  image: string
  date: string
}