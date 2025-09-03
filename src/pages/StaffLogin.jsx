import React, {useState} from 'react'
import Jumbotron from "../components/cards/Jumbotron";
import Banner from "../assets/images/hero.png";
import { useForm } from 'react-hook-form'

const StaffLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (data) => {
    setIsLoading(true);
    console.log(data);
    // Simulate a form submission delay
  setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 3000); // 3 seconds delay
  };

  return (
    <div className='w-full  bg-primary-400 text-white flex flex-col justify-center items-center text-4xl'>
      <Jumbotron title='Login' backgroundImage={Banner}/>
      <div className="w-10/12 md:w-9/12 lg:w-5/12 mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-8 font-grotesk py-10">
        <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>USER ID</label>
            <input type="text" placeholder='' className={`py-4 px-4 text-xl outline-none text-primary-400 ${errors.userId ? 'border border-red' : ''}`} {...register('userId', { required: 'UserId is required' })}/>
            {errors.userId && <p className='text-red'>{errors.userId.message}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>PASSWORD</label>
            <input type="text" placeholder='' className={`py-4 px-4 text-xl outline-none text-primary-400 ${errors.password ? 'border border-red' : ''}`} {...register('password', { required: 'Password is required' })}/>
               {errors.password && <p className='text-red'>{errors.password.message}</p>}
          </div>
          <button className={`relative overflow-hidden bg-primary-100 py-4 w-full text-base font-medium text-primary-400 ${
            isLoading ? 'bg-greeny-200 cursor-not-allowed' : ''}`} 
            disabled={isLoading}>LOGIN {isLoading && (
            <span className="absolute bottom-0 left-0 h-1 bg-primary-100 animate-loadingSlow"></span>
          )}</button>
          {submitted && <p>Login Successful!!!</p>}
        </form>
      </div>
    </div>
  )
}

export default StaffLogin