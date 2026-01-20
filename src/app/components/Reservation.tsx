import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';
import { Calendar, Clock, User, Phone, Sparkles, MessageSquare } from 'lucide-react';
import { clsx } from 'clsx';

type FormInputs = {
  fullName: string;
  phone: string;
  service: string;
  date: string;
  message: string;
};

// Replace with actual WhatsApp number (international format without +)
const WHATSAPP_NUMBER = "1234567890"; 

export const Reservation = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    const text = `
*New Reservation Request*
------------------------
*Name:* ${data.fullName}
*Phone:* ${data.phone}
*Service:* ${data.service}
*Preferred Date:* ${data.date}
*Message:* ${data.message}
    `.trim();

    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    
    window.open(url, '_blank');
  };

  const inputClasses = "w-full bg-transparent border-b border-gray-300 py-3 px-2 text-dark-900 focus:outline-none focus:border-gold-500 transition-colors placeholder-gray-400 font-light";
  const labelClasses = "block text-xs uppercase tracking-widest text-gray-500 mb-1";

  return (
    <section id="reservation" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Reserve Your Experience" subtitle="Bookings" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-2xl p-8 md:p-12 rounded-sm border border-gray-100"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Full Name */}
              <div>
                <label className={labelClasses}>Full Name</label>
                <div className="relative">
                  <User className="absolute right-2 top-3 text-gray-300 w-4 h-4" />
                  <input 
                    {...register("fullName", { required: true })} 
                    className={inputClasses} 
                    placeholder="Jane Doe"
                  />
                  {errors.fullName && <span className="text-red-400 text-xs mt-1">Required</span>}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className={labelClasses}>Phone Number</label>
                <div className="relative">
                  <Phone className="absolute right-2 top-3 text-gray-300 w-4 h-4" />
                  <input 
                    {...register("phone", { required: true })} 
                    className={inputClasses} 
                    placeholder="+1 (555) 000-0000"
                  />
                  {errors.phone && <span className="text-red-400 text-xs mt-1">Required</span>}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Service Selection */}
              <div>
                <label className={labelClasses}>Service</label>
                <div className="relative">
                  <Sparkles className="absolute right-2 top-3 text-gray-300 w-4 h-4" />
                  <select 
                    {...register("service", { required: true })} 
                    className={clsx(inputClasses, "appearance-none")}
                  >
                    <option value="">Select a treatment</option>
                    <option value="Manicure">Manicure</option>
                    <option value="Pedicure">Pedicure</option>
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Hair Extensions">Hair Extensions</option>
                    <option value="Microblading">Microblading</option>
                    <option value="Makeup">Makeup</option>
                  </select>
                  {errors.service && <span className="text-red-400 text-xs mt-1">Required</span>}
                </div>
              </div>

              {/* Date */}
              <div>
                <label className={labelClasses}>Preferred Date</label>
                <div className="relative">
                  <Calendar className="absolute right-2 top-3 text-gray-300 w-4 h-4" />
                  <input 
                    type="date"
                    {...register("date", { required: true })} 
                    className={inputClasses} 
                  />
                  {errors.date && <span className="text-red-400 text-xs mt-1">Required</span>}
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className={labelClasses}>Additional Notes</label>
              <div className="relative">
                <MessageSquare className="absolute right-2 top-3 text-gray-300 w-4 h-4" />
                <textarea 
                  {...register("message")} 
                  className={inputClasses} 
                  placeholder="Any allergies or special requests?"
                  rows={2}
                />
              </div>
            </div>

            <div className="pt-4 flex justify-center">
              <button 
                type="submit"
                className="px-10 py-4 bg-dark-900 text-white uppercase tracking-widest text-sm hover:bg-gold-500 transition-colors duration-300 shadow-lg hover:shadow-xl w-full md:w-auto"
              >
                Request via WhatsApp
              </button>
            </div>
            
            <p className="text-center text-xs text-gray-400 mt-4">
              *You will be redirected to WhatsApp to confirm your booking details directly with our team.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
