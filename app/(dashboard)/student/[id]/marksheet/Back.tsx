'use client'
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import React from 'react';

const FaArrowLeft = dynamic(() =>
  import('react-icons/fa').then((mod) => ({ default: mod.FaArrowLeft }))
);

function Back() {
  const router = useRouter();

  return (
    <FaArrowLeft
      className="cursor-pointer"
      size={30}
      onClick={() => router.back()}
    />
  );
}

export default Back;
