import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, Wallet, CheckCircle, ChevronRight, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { clearCart } from '../store/slices/cartSlice';

const Checkout = () => {
  const { items, totalPrice } = useSelector((state) => state.cart);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { addToast } = useToast();

  const handleNextStep = (data) => {
    if (step === 1) setStep(2);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate real world payment delay
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      dispatch(clearCart());
      addToast({
        title: 'Payment Successful',
        message: 'Your order has been placed and is being prepared.',
        type: 'success',
        duration: 5000
      });
    }, 2500);
  };

  if (items.length === 0 && step !== 3) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/restaurants')}>Browse Restaurants</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 font-heading text-center">Checkout</h1>
      
      {/* Steps Indicator */}
      <div className="flex items-center justify-center mb-12 max-w-2xl mx-auto">
        <StepIndicator currentStep={step} stepNum={1} label="Address" icon={<Truck size={18} />} />
        <div className={`h-1 flex-1 mx-2 rounded ${step >= 2 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
        <StepIndicator currentStep={step} stepNum={2} label="Payment" icon={<CreditCard size={18} />} />
        <div className={`h-1 flex-1 mx-2 rounded ${step === 3 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
        <StepIndicator currentStep={step} stepNum={3} label="Confirmation" icon={<CheckCircle size={18} />} />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="lg:w-2/3">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-surface rounded-2xl p-6 md:p-8 shadow-sm border border-border"
              >
                <h2 className="text-xl font-bold mb-6">Delivery Details</h2>
                <form id="address-form" onSubmit={handleSubmit(handleNextStep)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="First Name" {...register('firstName', { required: 'Required' })} error={errors.firstName?.message} />
                    <Input label="Last Name" {...register('lastName', { required: 'Required' })} error={errors.lastName?.message} />
                  </div>
                  <Input label="Contact Number" type="tel" {...register('phone', { required: 'Required' })} error={errors.phone?.message} />
                  <Input label="Street Address" {...register('address', { required: 'Required' })} error={errors.address?.message} />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input label="City" className="md:col-span-2" {...register('city', { required: 'Required' })} error={errors.city?.message} />
                    <Input label="Zip Code" {...register('zip', { required: 'Required' })} error={errors.zip?.message} />
                  </div>
                  <Input label="Delivery Instructions (Optional)" type="textarea" {...register('instructions')} />
                  
                  <div className="pt-4 flex justify-end">
                    <Button type="submit" size="lg" className="px-8">Continue to Payment <ChevronRight size={18} className="ml-1" /></Button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-surface rounded-2xl p-6 md:p-8 shadow-sm border border-border"
              >
                <h2 className="text-xl font-bold mb-6">Payment Method</h2>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div 
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 cursor-pointer flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    <CreditCard size={32} />
                    <span className="font-semibold text-sm">Credit Card</span>
                  </div>
                  <div 
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 rounded-xl border-2 cursor-pointer flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'wallet' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    <Wallet size={32} />
                    <span className="font-semibold text-sm">Digital Wallet</span>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                    <Input label="Cardholder Name" placeholder="John Doe" />
                    <Input label="Card Number" placeholder="0000 0000 0000 0000" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Expiry Date" placeholder="MM/YY" />
                      <Input label="CVC" placeholder="123" type="password" />
                    </div>
                  </div>
                )}
                
                {paymentMethod === 'wallet' && (
                  <div className="p-8 text-center bg-gray-50 dark:bg-slate-800/50 rounded-xl animate-in fade-in slide-in-from-bottom-4">
                    <p className="text-gray-500 mb-4">You will be redirected to your digital wallet provider to securely complete the purchase.</p>
                  </div>
                )}

                <div className="mt-8 flex justify-between items-center pt-6 border-t border-border">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back to Address</Button>
                  <Button size="lg" className="px-8 shadow-lg shadow-primary/30" onClick={handlePayment} isLoading={isProcessing}>
                    <Lock size={16} className="mr-2" /> Pay ${(totalPrice + 5.00).toFixed(2)}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-surface rounded-2xl p-8 md:p-12 shadow-sm border border-border text-center"
              >
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-2">Order Confirmed!</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                  Thank you for your order. We've sent a confirmation email with order details and tracking link.
                </p>
                <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6 mb-8 inline-block text-left w-full max-w-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-500">Order number:</span>
                    <span className="font-semibold">#SMD-{Math.floor(Math.random() * 90000) + 10000}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Estimated delivery:</span>
                    <span className="font-semibold">30-45 mins</span>
                  </div>
                </div>
                <div>
                  <Button size="lg" onClick={() => navigate('/')}>Return to Home</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        {step !== 3 && (
          <div className="lg:w-1/3">
            <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm sticky top-24">
              <h3 className="text-lg font-bold mb-4 font-heading border-b border-border pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className="text-sm font-semibold bg-gray-100 dark:bg-slate-800 w-6 h-6 rounded flex items-center justify-center shrink-0">
                        {item.quantity}
                      </div>
                      <div>
                        <p className="font-medium text-sm line-clamp-2">{item.name}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-sm shrink-0 whitespace-nowrap ml-4">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 text-sm border-t border-border pt-4">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span>$3.00</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Taxes</span>
                  <span>$2.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-3 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">${(totalPrice + 5.00).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const StepIndicator = ({ currentStep, stepNum, label, icon }) => (
  <div className={`flex flex-col items-center gap-2 ${stepNum <= currentStep ? 'text-primary' : 'text-gray-400'}`}>
    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
      stepNum < currentStep ? 'bg-primary border-primary text-white' : 
      stepNum === currentStep ? 'border-primary bg-primary/10' : 'border-gray-200 dark:border-gray-700 bg-surface'
    }`}>
      {icon}
    </div>
    <span className="text-xs font-semibold uppercase tracking-wider hidden sm:block">{label}</span>
  </div>
);

export default Checkout;
