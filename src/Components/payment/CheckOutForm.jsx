import React, { useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useNavigate, useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const CheckOutForm = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [processing, setProcessing] = useState(false);

    // Fetch participant registration details
    const { data: regData, isLoading } = useQuery({
        queryKey: ['participantRegistration', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/api/participant/camp/${id}`);
            return res.data;
        },
        enabled: !!id,
    });

    if (isLoading) return <div className="text-center p-6">Loading payment details...</div>;
    if (!regData) return <div className="text-red-500 text-center p-6">Registration not found or unauthorized.</div>;

    const amount = regData.campFees ?? 0;
    const alreadyPaid = !!regData?.transactionId;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!stripe || !elements) {
            setError('Stripe is not ready. Please try again later.');
            return;
        }

        setProcessing(true);

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
            setError('Card details not found.');
            setProcessing(false);
            return;
        }

        try {
            // Create payment method
            const { error: createError, paymentMethod } = await stripe.createPaymentMethod({
                type: 'card',
                card: cardElement,
                billing_details: {
                    name: user?.name || user?.displayName || 'Anonymous',
                    email: user?.email
                },
            });

            if (createError) {
                setError(createError.message);
                setProcessing(false);
                return;
            }

            // Create payment intent on server
            const { data } = await axiosSecure.post('/api/create-payment-intent', { price: amount });
            const { clientSecret } = data;

            // Confirm card payment
            const confirmResult = await stripe.confirmCardPayment(clientSecret, {
                payment_method: paymentMethod.id
            });

            if (confirmResult.error) {
                setError(confirmResult.error.message);
                setProcessing(false);
                return;
            }

            if (confirmResult.paymentIntent.status === 'succeeded') {
                const transactionId = confirmResult.paymentIntent.id;

                // Update participant status
                await axiosSecure.put(`/api/participant/camp/${id}/pay`, { transactionId });

                // Save to payment collection
                await axiosSecure.post('/api/payments', {
                    participantId: regData._id,
                    campId: regData.campId,
                    amount,
                    currency: 'usd',
                    transactionId,
                    paymentMethod: 'card',
                    status: 'succeeded',
                });

                await Swal.fire({
                    icon: 'success',
                    title: 'Payment Successful!',
                    html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
                    confirmButtonText: 'Go to Dashboard'
                });

                navigate('/dashboard/register');
            }

        } catch (err) {
            setError(err.message || 'Payment failed. Please try again.');
        } finally {
            setProcessing(false);
        }
    };

    if (alreadyPaid) {
        return (
            <div className="text-green-600 text-center p-6">
                ✅ You have already paid for this camp.<br />
                Transaction ID: <code>{regData.transactionId}</code>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4">
            <h2 className="text-xl font-semibold">Pay for: {regData?.campName}</h2>
            <p className="text-gray-600 mb-2">Amount: <strong>${amount.toFixed(2)}</strong></p>
            <CardElement className="p-3 border rounded" />
            {error && <p className="text-red-600">{error}</p>}
            <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={!stripe || processing || alreadyPaid}
            >
                {processing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
            </button>
        </form>
    );
};

export default CheckOutForm;
