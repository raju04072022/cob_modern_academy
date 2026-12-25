import React, { Suspense } from 'react';
import { FaHandPointRight } from 'react-icons/fa';
import { StudentDTO } from '@/types';
import StudentTableActions from './TableActions';
import Link from 'next/link';
import { getStudents } from '@/lib/getStudent';
import LoadingSkeleton from '@/components/LoadingSkeleton';

const columns = [
  'Name',
  'Class',
  'Roll No',
  'Monthly Fees',
  'Adm. / Readm. Fees',
  'Due Fees',
  'Action',
];

export default async function StudentTable({searchParams}: {searchParams?:
    Promise<{
      search?:string,
      filter?:string,
    }>}) {

  return (
    <div className="overflow-x-auto">
      <table className="w-min min-w-full text-sm text-left rtl:text-right text-gray-400 bg-gray-800">

        <thead className="text-xs uppercase bg-gray-700 text-gray-400">
          <tr>
            {columns.map((item) => (
              <th
                key={item}
                scope="col"
                className="px-6 py-3"
              >
                <p className="whitespace-nowrap">
                  {item}
                </p>
              </th>
            ))}
          </tr>
        </thead>

        <Suspense fallback={<LoadingSkeleton />}>
          <StudentRows searchParams={searchParams}/>
        </Suspense>

      </table>
    </div>
  );
}


async function StudentRows({searchParams}: {searchParams?:
    Promise<{
      search?:string,
      filter?:string,
    }>}) {
  const studentsData: StudentDTO[] =
    await getStudents();
    
 const searchParam=await searchParams;
  const search=searchParam?.search||'';
  const filter=searchParam?.filter||'';

  const searchedData = search
    ? studentsData.filter((std) =>
        std.name
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
    : studentsData;

    const filteredData=filter?
    searchedData.filter((item)=>item.current_class===filter)
    :searchedData

  if (filteredData.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={12}>
            <div className="flex items-center justify-center w-full text-center h-20">
              <p>No data found!</p>
            </div>
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {filteredData.map((item) => (
        <Row
          key={item._id}
          item={item}
        />
      ))}
    </tbody>
  );
}


function Row({ item }: { item: StudentDTO }) {
  return (
    <tr
      style={{
        borderBottom: '1px solid gray',
      }}
    >
      <td className="px-6 py-4 cursor-pointer flex items-center gap-3 font-semibold text-blue-300 transition hover:underline">
        <div className="flex items-center gap-5">
          <div className="flex gap-2 items-center">
            <Link
              href={`/student/${item._id}`}
              className="flex gap-3 items-center"
            >
              <p className="whitespace-nowrap">
                {item.name}
              </p>

              <FaHandPointRight size={20} />
            </Link>
          </div>
        </div>
      </td>

      <td className="px-6 py-4">
        {item.current_class}
      </td>

      <td className="px-6 py-4">
        {item.rollno}
      </td>

      <td className="px-6 py-4">
        {item.monthly_fees}
      </td>

      <td className="px-6 py-4">
        {item.registration_fees}
      </td>

      <td className="px-6 py-4">
        {item.dueFees}
      </td>

      <td className="px-6 py-4 flex items-center gap-2">
        <StudentTableActions student={item} />
      </td>
    </tr>
  );
}