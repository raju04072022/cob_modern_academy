
'use client';
import { useState } from 'react';
import { EditButton, DeleteButton } from '../../../components/Button';
import AddStudentModal from './AddStudent';
import DeleteStudent from './DeleteStudent';
import { StudentDTO } from '@/types';

type DeleteDTO = {
  name: string;
  id: string | undefined;
};

export default function StudentTableActions({
  student,
}: {
  student: StudentDTO;
}) {
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);

  const [editParam, setEditParam] =
    useState<StudentDTO | null>(null);

  const [deleteParam, setDeleteParam] =
    useState<DeleteDTO | null>(null);

  return (
    <>
      <EditButton
        onClick={() => {
          setIsEdit(true);
          setEditParam(student);
        }}
      />

      <DeleteButton
        onClick={() => {
          setIsDelete(true);

          setDeleteParam({
            name: student.name,
            id: student._id,
          });
        }}
      />

    <AddStudentModal open={isEdit} type='edit' setOpen={setIsEdit} editParam={editParam}/>
    <DeleteStudent open={isDelete} setOpen={setIsDelete} deleteParam={deleteParam} /> 
    </>
  );
}

