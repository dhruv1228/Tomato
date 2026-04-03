import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useToast } from '../ui/Toast';

const ReservationForm = ({ restaurantId }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { addToast } = useToast();

  const onSubmit = async (data) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        addToast({
          title: 'Reservation Confirmed',
          message: `Table booked for ${data.guests} on ${data.date} at ${data.time}`,
          type: 'success'
        });
        resolve();
      }, 1500);
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="date"
          label="Date"
          {...register('date', { required: 'Please select a date' })}
          error={errors.date?.message}
          min={new Date().toISOString().split('T')[0]}
        />
        <Input
          type="time"
          label="Time"
          {...register('time', { required: 'Please select a time' })}
          error={errors.time?.message}
        />
      </div>
      
      <Input
        type="number"
        label="Number of Guests"
        min="1"
        max="20"
        {...register('guests', { 
          required: 'Number of guests is required',
          min: { value: 1, message: 'Minimum 1 guest required' },
          max: { value: 20, message: 'Maximum 20 guests allowed online. Contact restaurant for larger parties.' } 
        })}
        error={errors.guests?.message}
      />

      <Input
        type="textarea"
        label="Special Requests (Optional)"
        placeholder="Any dietary restrictions, occasions, etc."
        {...register('requests')}
        className="h-24 py-2 resize-none"
      />

      <Button
        type="submit"
        className="w-full"
        size="lg"
        isLoading={isSubmitting}
      >
        Confirm Reservation
      </Button>
    </form>
  );
};

export default ReservationForm;
