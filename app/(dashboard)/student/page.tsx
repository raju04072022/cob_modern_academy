
import { SearchInput } from '../../../components/SearchInput';
import StudentTable from './StudentTable';
import NavToPaymentHistory from './NavToPaymentHistory';
import AddStudentFeature from './AddStudentFeature';
import ClassFIlter from './Classfilter';

export default async function Student(props:{
  searchParams?:
    Promise<{
      search?:string,
      filter?:string,
    }>
  
}) {

 
    return (
      <div className='w-full flex text-black flex-col gap-2' >
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl font-semibold text-white'>Students</h1>
          <div className='hidden md:flex items-center gap-5'>
                <div className="flex items-center gap-3">
                <NavToPaymentHistory/>          
                <ClassFIlter/>
                </div>
                <SearchInput/>                                
          </div>
        </div>
        <div className=' md:hidden flex items-center gap-5'>
                <div className="flex items-center gap-3">                               
                </div>            
              <AddStudentFeature/>                    
        </div>
        <div className='md:hidden flex gap-3 items-center'>
         <ClassFIlter/>
         <SearchInput/>
        </div>
        <StudentTable searchParams={props.searchParams}/>      
      </div>
    )
}




