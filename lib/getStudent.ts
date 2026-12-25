import { Student } from "@/models/students";
import { connectToDatabase } from "./mongoose";
import { StudentPayment } from "@/models/studentPayment";

console.log("Payment collection:", StudentPayment.collection.name);
export async function getStudents() {
  await connectToDatabase();

  const students = await Student.aggregate([
    {
      $lookup: {
        from: 'studentpayments', // check your actual collection name
        let: {
          studentId: {$toString:'$_id'},
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $eq: ['$studentId', '$$studentId'],
              },
            },
          },
          {
            $sort: {
              createdAt: -1,
            },
          },
          {
            $limit: 1,
          },
          {
            $project: {
              _id: 0,
              due_fees: 1,
            },
          },
        ],
        as: 'latestPayment',
      },
    },
    {
      $addFields: {
        dueFees: {
          $ifNull: [
            {
              $arrayElemAt: ['$latestPayment.due_fees', 0],
            },
            0,
          ],
        },
      },
    },
    {
      $project: {
        latestPayment: 0,
      },
    },
  ]);

  return JSON.parse(JSON.stringify(students));
}