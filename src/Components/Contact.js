import { useState } from "react";
import { useForm } from 'react-hook-form';

const Contact = () => {
  const [message, setMessage] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);  
    setMessage(true);  
  };

  return (
    <div className="contact-container" style={{ marginTop: "80px" }}>
      <div className="contact-left">
        <img
          src={"https://foodfire-app.netlify.app/Contact-Us.13c5d28a.png"}
          alt="Contact Us"
        />
      </div>
      <div className="contact-right" style={{ marginTop: "80px" }}>
        <h1>Contact Us</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input 
            {...register('name', { required: 'Name is required' })}
            placeholder="Enter your name"
          />
          {errors.name && <p>this field can not be empty</p>} 
          
          <input 
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/,
                message: 'Invalid email address'
              }
            })}
            placeholder="Enter your email"
          />
          {errors.email && <p>{errors.email.message}</p>}
          
          <textarea 
            {...register('message', { required: 'Message is required' })}
            placeholder="Type your message here..."
          />
          {errors.message && <p>{errors.message.message}</p>}

          <button type="submit">Submit</button>

          {message && (
            <span>Thanks for contacting FoodFire, We will reply ASAP.</span>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
