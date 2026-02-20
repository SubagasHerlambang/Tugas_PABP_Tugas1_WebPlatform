import CheckoutForm from '@/components/CheckoutForm';

export const metadata = {
  title: 'Checkout - NextStore',
  description: 'Selesaikan pesanan Anda',
};

export default function CheckoutPage() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <CheckoutForm />
      </div>
    </section>
  );
}
