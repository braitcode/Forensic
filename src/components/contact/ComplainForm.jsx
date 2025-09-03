import React, {useState} from 'react'
import { countries } from './Countries'
import { useForm } from 'react-hook-form'
import ThankYou from './ThankYou'
const ComplainForm = () => {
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
    <div className="w-11/12 mx-auto space-y-10 lg:space-y-20 font-grotesk">
        <h1 className='font-grotesk text-2xl lg:text-4xl font-bold text-center mt-10 lg:mt-20'>COMPLAINT FORM</h1>
        {submitted ? <ThankYou/> : <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-8">
          <div className="flex flex-col lg:flex-row gap-4 w-full">
          <div className="flex flex-col lg:w-1/2 ">
            <label htmlFor="" className='text-base font-medium'>FIRST NAME</label>
            <input type="text" placeholder='First Name' className='py-3 px-4 text-xl text-primary-400 outline-none '/>
          </div>
          <div className="flex flex-col lg:w-1/2">
            <label htmlFor="" className='text-base font-medium'>LAST NAME</label>
            <input type="text" placeholder='Last Name' className='py-3 px-4 text-xl outline-none text-primary-400'/>
          </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="" className='text-base font-medium'>COUNTRY</label>
      <select name="country" id="country" placeholder="Country" className="rounded-lg py-2 text-primary-400 outline-none">
      <option value="">Select a country</option>
      {countries.map((country, index) => (
        <option key={index} value={country}>
          {country}
        </option>
      ))}
    </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>PHONE NUMBER(PLEASE INCLUDE COUNTRY CODE (IF APPLICABLE)</label>
            <input type="text" placeholder='' className='py-3 px-4 text-xl outline-none text-primary-400'/>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>EMAIL <span className='text-red'>*</span></label>
            <input type="email" placeholder='Email Address' className={`py-3 px-4 text-xl outline-none text-primary-400 ${errors.email ? 'border border-red' : ''}`} 
             {...register('email', {
                required: 'This field is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Invalid email address',
                },
              })}/>
               {errors.email && <p className='text-red'>{errors.email.message}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>HOW MUCH MONEY DID YOU LOSE? (IF APPLICABLE)</label>
            <input type="text" placeholder='' className='py-3 px-4 text-xl outline-none text-primary-400'/>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>NAME OF OFFENDING PERSON OR COMPANY(IF UNKNOWN, PLEASE ENTER N/A)</label>
            <textarea name="" id="" placeholder='Your Message' className='rounded-lg text-lg py-3 px-4 outline-none text-primary-400'></textarea>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>WEBSITE / URL(DO THE OFFENDERS OPERATE A WEBSITE? IF NOT, LEAVE BLANK. PLEASE INCLUDE HTTP OR HTTPS)</label>
            <input type="text" placeholder='' className='py-3 px-4 text-xl outline-none text-primary-400'/>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="" className='text-base font-medium'>COMMENT *(PLEASE TELL US WHAT HAPPENED) <span className='text-red'>*</span></label>
            <textarea name="" id="" placeholder='' className={`rounded-lg text-lg py-3 px-4 outline-none text-primary-400 ${errors.message ? 'border border-red' : ''}`} {...register('message', { required: 'Message is required' })}></textarea>
            {errors.message && <p className='text-red'>{errors.message.message}</p>}
          </div>
          
          <button className={`bg-primary-100 text-primary-400 px-14 py-3 relative overflow-hidden ${
            isLoading ? 'bg-greeny-200 cursor-not-allowed' : ''}`}
          disabled={isLoading}>SUBMIT FORM {isLoading && (
            <span className="absolute bottom-0 left-0 h-1 bg-primary-100 animate-loadingSlow"></span>
          )}</button>
         
        </form>}
      </div>
  )
}

export default ComplainForm