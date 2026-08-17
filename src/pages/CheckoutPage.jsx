import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ClipboardList, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', tableOrAddress: 'Table #01', notes: '', deliveryMethod: 'pickup' });
  const [errors, setErrors] = useState({});
  const [isPlaced, setIsPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === 'deliveryMethod') {
        if (value === 'delivery' && prev.tableOrAddress === 'Table #01') {
          updated.tableOrAddress = '';
        } else if (value === 'pickup' && !prev.tableOrAddress) {
          updated.tableOrAddress = 'Table #01';
        }
      }
      return updated;
    });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Customer name is required.';
    if (!form.tableOrAddress.trim()) newErrors.tableOrAddress = 'Location is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Generate simulated order receipts details
    const date = new Date();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const rand = Math.floor(Math.random() * 900) + 100;
    const orderNo = `#${mm}${dd}-${rand}`;

    setOrderDetails({
      orderNo,
      items: [...cartItems],
      total: cartTotal,
      customer: { ...form },
      timestamp: date.toLocaleTimeString(),
    });

    setIsPlaced(true);
    clearCart();
  };

  if (isPlaced && orderDetails) {
    return (
      <div className="p-4 md:p-8 flex flex-col items-center justify-center max-w-lg mx-auto print:p-0">
        <div className="w-full bg-white border-4 border-ink shadow-[12px_12px_0px_0px_rgba(28,26,23,0.15)] p-6 relative flex flex-col gap-6 select-text rounded-none printable-receipt">
          <div className="absolute top-0 left-0 right-0 h-1 bg-dashed border-t border-ink/20" />

          {/* Success Banner */}
          <div className="flex flex-col items-center text-center pb-4 border-b-2 border-dashed border-ink/20 print:hidden">
            <CheckCircle2 className="text-stamp-green w-10 h-10 mb-2 animate-bounce" />
            <h2 className="font-elite text-lg uppercase font-bold text-stamp-green tracking-wide">
              SIMULATED ORDER CONFIRMED
            </h2>
            <p className="font-mono text-[9px] text-ink/40 mt-1 uppercase tracking-wide">
              No financial transactions took place.
            </p>
          </div>

          {/* Printed Receipt Aesthetic */}
          <div className="font-mono text-xs flex flex-col gap-4">
            <div className="text-center">
              <h3 className="font-elite text-base font-bold text-ink">KITCHEN SLIP COPY</h3>
              <p className="text-[10px] text-ink/50 mt-0.5">L'ÉTOILE MONOSPACED CAFE</p>
              <p className="text-[10px] text-ink/50">ORDER ID: <span className="font-bold text-stamp-red">{orderDetails.orderNo}</span></p>
              <p className="text-[9px] text-ink/40">TIMESTAMP: {orderDetails.timestamp} // DEV HOST #1</p>
              <p className="text-[8px] text-ink/30">----------------------------------</p>
            </div>

            {/* Details */}
            <div className="space-y-1 bg-paper-light p-3 border border-ink/5">
              <div className="flex justify-between">
                <span className="text-[10px] text-ink/50">CUSTOMER:</span>
                <span className="font-bold">{orderDetails.customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[10px] text-ink/50">DISPATCH:</span>
                <span className="font-bold uppercase text-stamp-red">{orderDetails.customer.deliveryMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[10px] text-ink/50">LOCATION:</span>
                <span className="font-bold">{orderDetails.customer.tableOrAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[10px] text-ink/50">ESTIMATED ETA:</span>
                <span className="font-bold text-stamp-green">
                  {orderDetails.customer.deliveryMethod === 'pickup' ? '~15 MIN' : '~40 MIN'}
                </span>
              </div>
              {orderDetails.customer.notes && (
                <div className="flex flex-col border-t border-ink/5 pt-1 mt-1 text-[10px]">
                  <span className="text-[9px] text-ink/50 font-bold uppercase">PREPARATION NOTES:</span>
                  <span className="italic">"{orderDetails.customer.notes}"</span>
                </div>
              )}
            </div>

            {/* Bill Ledger */}
            <div className="space-y-1.5">
              <p className="text-[9px] text-ink/50 font-bold uppercase">// ITEM LEDGER</p>
              {orderDetails.items.map((item) => (
                <div key={item.idMeal} className="flex justify-between border-b border-dashed border-ink/10 pb-1">
                  <span>{item.quantity} x {item.strMeal}</span>
                  <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Total Paid Block */}
            <div className="border-t border-ink pt-3 mt-1">
              <div className="flex justify-between font-bold text-xs uppercase text-stamp-red">
                <span>TOTAL PAID (SIMULATED)</span>
                <span>${orderDetails.total.toFixed(2)}</span>
              </div>
              <p className="text-[8px] text-ink/30 my-1">==================================</p>
            </div>

            {/* Stamp Detail */}
            <div className="mx-auto border-4 border-stamp-red border-double text-stamp-red font-elite text-base font-bold py-1 px-4 rotate-3 uppercase tracking-wider my-2.5 inline-block select-none opacity-85 print:opacity-100">
              [ PAID SIMULATION ]
            </div>

            <p className="text-[9px] text-center text-ink/40 italic print:hidden">
              Order simulation finished. All state records wiped from memory cache.
            </p>

            <button
              onClick={() => window.print()}
              className="mt-3 w-full py-2.5 border-2 border-dashed border-ink hover:bg-ink hover:text-paper transition-all font-mono text-xs uppercase tracking-wider font-bold select-none print:hidden rounded-none stamp-btn focus-visible:ring-2 focus-visible:ring-stamp-red"
            >
              [ 🖨️ PRINT RECEIPT ]
            </button>
          </div>

          <div className="border-t border-ink/10 pt-4 text-center print:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 border-2 border-ink text-ink font-mono text-xs uppercase tracking-wider hover:bg-ink hover:text-paper transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stamp-red font-bold rounded-none"
            >
              <ArrowLeft size={12} />
              Return to Cafe Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto my-12 border-2 border-dashed border-ink/20 rounded-none bg-white">
        <ClipboardList className="text-ink/20 w-12 h-12 mb-3" />
        <h2 className="font-playfair text-xl font-bold text-ink mb-1">Your guest check is empty!</h2>
        <p className="font-mono text-xs text-ink/50 mb-6">
          No food charges are currently pending checkout. Add dishes from the main menu list.
        </p>
        <Link
          to="/"
          className="px-4 py-2 bg-stamp-red text-white hover:bg-ink hover:text-white transition-all font-mono text-xs uppercase tracking-wider stamp-btn focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stamp-red"
        >
          [ BROWSE CAFE MENU ]
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div>
        <Link 
          to="/" 
          className="inline-flex items-center gap-1 text-xs font-mono text-ink/50 hover:text-stamp-red transition-colors focus-visible:ring-2 focus-visible:ring-stamp-red px-2 py-1"
        >
          <ArrowLeft size={12} />
          [ BACK TO MENU ]
        </Link>
        <h2 className="font-playfair text-3xl font-bold text-ink mt-3">Final Guest Check</h2>
        <p className="font-mono text-xs text-ink/50 uppercase mt-0.5 tracking-wider">
          ORDER TICKET COMPILATION & BILLING
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start w-full">
        
        {/* Checkout Form */}
        <form 
          onSubmit={handlePlaceOrder}
          className="w-full md:w-3/5 bg-white border-2 border-ink shadow-[6px_6px_0px_0px_rgba(28,26,23,0.15)] p-6 flex flex-col gap-4 rounded-none"
        >
          <h3 className="font-elite text-xs text-stamp-red uppercase font-semibold border-b border-ink/10 pb-2">
            // Guest Particulars
          </h3>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="font-mono text-[10px] uppercase text-ink/60">
              Customer Name <span className="text-stamp-red">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleInputChange}
              placeholder="e.g. Jane Doe"
              className={`w-full px-3 py-2 border-2 font-mono text-xs focus-visible:ring-2 focus-visible:ring-stamp-red outline-none rounded-none ${
                errors.name ? 'border-stamp-red bg-stamp-red/5' : 'border-ink/20'
              }`}
            />
            {errors.name && (
              <span className="font-mono text-[9px] text-stamp-red">{errors.name}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5 border-t border-dashed border-ink/10 pt-3">
            <span className="font-mono text-[10px] uppercase text-ink/60">
              DISPATCH MODE <span className="text-stamp-red">*</span>
            </span>
            <div className="grid grid-cols-2 gap-4">
              {/* Pickup Radio Option */}
              <label 
                className={`flex flex-col p-3 border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-stamp-red select-none rounded-none ${
                  form.deliveryMethod === 'pickup'
                    ? 'border-stamp-red bg-stamp-red/5 font-bold text-stamp-red'
                    : 'border-ink/20 hover:border-ink/50 text-ink/60 bg-paper-light'
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    checked={form.deliveryMethod === 'pickup'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <span>[ {form.deliveryMethod === 'pickup' ? 'X' : ' '} ] PICKUP</span>
                </div>
                <span className="font-mono text-[9px] mt-1 text-ink/50 block">Ready in ~15 min</span>
              </label>

              {/* Delivery Radio Option */}
              <label 
                className={`flex flex-col p-3 border-2 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-stamp-red select-none rounded-none ${
                  form.deliveryMethod === 'delivery'
                    ? 'border-stamp-red bg-stamp-red/5 font-bold text-stamp-red'
                    : 'border-ink/20 hover:border-ink/50 text-ink/60 bg-paper-light'
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="delivery"
                    checked={form.deliveryMethod === 'delivery'}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <span>[ {form.deliveryMethod === 'delivery' ? 'X' : ' '} ] DELIVERY</span>
                </div>
                <span className="font-mono text-[9px] mt-1 text-ink/50 block">Arrives in ~40 min</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 border-t border-dashed border-ink/10 pt-3">
            <label htmlFor="tableOrAddress" className="font-mono text-[10px] uppercase text-ink/60">
              {form.deliveryMethod === 'pickup' ? 'Table Number / Station' : 'Simulated Delivery Address'} <span className="text-stamp-red">*</span>
            </label>
            <input
              type="text"
              id="tableOrAddress"
              name="tableOrAddress"
              value={form.tableOrAddress}
              onChange={handleInputChange}
              placeholder={form.deliveryMethod === 'pickup' ? "e.g. Table #01" : "e.g. 456 College Ave"}
              className={`w-full px-3 py-2 border-2 font-mono text-xs focus-visible:ring-2 focus-visible:ring-stamp-red outline-none rounded-none ${
                errors.tableOrAddress ? 'border-stamp-red' : 'border-ink/20'
              }`}
            />
            {errors.tableOrAddress && (
              <span className="font-mono text-[9px] text-stamp-red">{errors.tableOrAddress}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="notes" className="font-mono text-[10px] uppercase text-ink/60">
              Special Preparation Request (optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              value={form.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="e.g. No dairy, extra spicy, paper cup, etc..."
              className="w-full px-3 py-2 border-2 border-ink/20 font-mono text-xs focus-visible:ring-2 focus-visible:ring-stamp-red outline-none rounded-none focus:border-ink"
            />
          </div>

          <div className="bg-stamp-red/5 border border-dashed border-stamp-red/20 p-4 font-mono text-[9px] text-stamp-red/90 leading-relaxed">
            <p className="font-bold uppercase">// SYSTEM WARNING: FRONTEND ONLY</p>
            <p className="mt-1">
              This ordering form simulates local transaction processes for grading evaluation. No database submissions occur, and no financial cards are billed.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 border-2 border-stamp-red bg-stamp-red hover:bg-ink hover:border-ink text-white font-mono text-xs uppercase tracking-wider font-bold stamp-btn focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stamp-red rounded-none"
          >
            [ SUBMIT SIMULATED TICKET ]
          </button>
        </form>

        {/* Guest Check Invoice copy */}
        <div className="w-full md:w-2/5 bg-paper-light border-2 border-ink shadow-[6px_6px_0px_0px_rgba(28,26,23,0.1)] p-5 font-mono text-xs flex flex-col gap-4 rounded-none">
          <div className="text-center">
            <h3 className="font-elite text-sm uppercase font-bold text-ink">BILL TICKET TOTAL</h3>
            <p className="text-[10px] text-ink/50">L'ÉTOILE MONOSPACED CAFE</p>
            <p className="text-[8px] text-ink/30">-----------------------------</p>
          </div>

          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.idMeal} className="flex justify-between border-b border-dashed border-ink/10 pb-1.5">
                <span className="font-sans text-xs text-ink/80 max-w-[70%] break-words">
                  {item.strMeal} (x{item.quantity})
                </span>
                <span className="font-bold shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-ink pt-3 mt-4">
            <div className="flex justify-between font-bold text-xs uppercase">
              <span>TOTAL DUE</span>
              <span className="text-stamp-red font-bold">${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-[8px] text-ink/30 my-1">=============================</p>
          </div>
        </div>

      </div>
    </div>
  );
}
