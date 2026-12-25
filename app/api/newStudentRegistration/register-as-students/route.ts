import { NextRequest, NextResponse } from "next/server";
import {Student} from "../../../../models/students";
import {NewStudentRegistration} from "../../../../models/newStudentRegistration";

export async function POST(req: NextRequest) {
  try {
    const [regData, students, candidates] = await Promise.all([
      req.json() as Promise<string[]>, // assuming regData is an array of IDs
      Student.find(),
      NewStudentRegistration.find(),
    ]);

    const classCounts:Record<string, number>={};
    for (const student of students) {
      const cur_class=student.current_class;
      const roll=Number(student.rollno);
      if(!classCounts[cur_class]||roll>classCounts[cur_class]){
        classCounts[cur_class]=roll;
      }
    }
    for (const id of regData) {
      const candidate = candidates.find((el) => el._id.toString() === id);
      if (!candidate) continue;
      classCounts[candidate.class]=( classCounts[candidate.class]??0)+1;
      const nextCount =  classCounts[candidate.class]; 
      const rollno = nextCount;
      const data = {
        name: candidate.name,
        current_class: candidate.class,
        address: candidate.address,
        father_name: candidate.father_name,
        mother_name: candidate.mother_name,
        gender: candidate.gender,
        phone: candidate.phone,
        monthly_fees: 4000,
        registration_fees: 10000,
        dob: candidate.dob,
        section:'A',
        rollno
      };

      await Promise.all([
        Student.create(data),
        NewStudentRegistration.findByIdAndDelete(id),
      ]);
    }

    return NextResponse.json(
      { message: "The candidate(s) have been registered as student(s)." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in student registration:", error);
    return NextResponse.json(
      { message: "An error occurred while registering candidates." },
      { status: 500 }
    );
  }
}
