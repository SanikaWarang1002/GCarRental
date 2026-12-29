import { useLocation, useNavigate } from "react-router-dom";

const Receipt = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const receipt = state?.receipt;

  if (!receipt) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">
          Receipt not found.
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-black text-white p-8 text-center">
          <h1 className="text-4xl font-bold">
            GCarRental
          </h1>

          <p className="mt-2">
            Payment Receipt
          </p>
        </div>

        {/* Success */}
        <div className="text-center py-8">
          <div className="text-6xl">✅</div>

          <h2 className="text-3xl font-bold mt-3 text-green-600">
            Payment Successful
          </h2>
        </div>

        {/* Receipt Details */}

        <div className="px-10 pb-10">

          <div className="grid grid-cols-2 gap-5">

            <Info title="Receipt No." value={`RC-${Date.now()}`} />

            <Info title="Booking ID" value={receipt.bookingId} />

            <Info title="Transaction ID" value={receipt.transactionId} />

            {/* <Info title="Customer" value={receipt.customer} /> */}

            <Info title="Vehicle" value={receipt.vehicle} />

            <Info title="Payment Method" value={receipt.paymentMethod} />

            <Info title="Rental Type" value={receipt.pricingType} />

            <Info title="Duration" value={`${receipt.duration} Hours`} />

            <Info title="Date" value={new Date().toLocaleString()} />

            <Info
              title="Amount Paid"
              value={`$ ${receipt.amount}`}
            />

          </div>

          <div className="mt-10 flex justify-center gap-5">

            <button
              onClick={() => window.print()}
              className="bg-black text-white px-6 py-3 rounded-lg"
            >
              Print Receipt
            </button>

            <button
              onClick={() => navigate("/my-account")}
              className="bg-teal-500 text-white px-6 py-3 rounded-lg"
            >
              Profile
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

const Info = ({ title, value }) => (
  <div className="border rounded-lg p-4">
    <p className="text-gray-500 text-sm">{title}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

export default Receipt;