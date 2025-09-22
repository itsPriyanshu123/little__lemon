import React from 'react'
import { useForm } from 'react-hook-form'
const AboutFrom = () => {

  const form = useForm();
  const { register, handleSubmit, formState: { errors } } = form;
  return (
    <div classsName='w-full h-auto max-w-3xl flex flex-col items-center justify-center my-10 p-5 bg-yellow-500'>
      <h2 className='text-2xl font-serif mb-5'>Contact Us</h2>
      <form onSubmit={handleSubmit(data => console.log(data))} className='w-full flex flex-col items-center justify-center '>
        <div className='grid grid-cols-2 gap-6 w-full'>
          <div>
            <input   type='text' placeholder='Name' className='w-full p-2 mb-3 border-b-4 focus:outline-none focus:border-orange-600 border-orange-400' {...register(" First_name", { required: "Name is required" })} />
            {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
          </div>
          <div>
            <input type='text' placeholder='last_name'  className='w-full p-2 mb-3 border-b-4 focus:outline-none focus:border-orange-600 border-orange-400'  {...register("Last_name", { required: "Last name is required" })} />
          </div>



        </div>
        <div className='w-full'>

          <input type='email' placeholder='Email'  className='w-full p-2 mb-3 border-b-4 focus:outline-none focus:border-orange-600 border-orange-400'  {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })} />
          {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
        </div>

        <div className='text-area w-full mb-3'>

          <label for="message" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your message</label>
          <textarea id="message" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Write your thoughts here..."></textarea>

        </div>
        <div className='Submit-btn'>
            <button type="submit" class="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-orange-600 dark:hover:bg-orange-700 dark:focus:ring-orange-800">Submit</button>
        </div>

      </form>
    </div>
  )
}

export default AboutFrom