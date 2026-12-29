import { useLocation, useNavigate } from "react-router-dom";

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const cars = location.state?.cars || [];

  return (
    <div className="bg-gray-100 min-h-screen px-6 py-10">
      
      <h1 className="text-3xl font-bold mb-6">
        Search Results
      </h1>

      {cars.length === 0 ? (
        <p className="text-gray-500">
          No cars found for selected filters.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {cars.map((car) => (
            <div
              key={car._id}
              onClick={() => navigate(`/car/${car.slug}`)}
              className="bg-white rounded-lg shadow hover:shadow-xl cursor-pointer overflow-hidden"
            >
              <img
                src={car.image}
                className="h-48 w-full object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">
                  {car.name}
                </h2>

                <p className="text-gray-500">
                  {car.brand}
                </p>

                <p className="mt-2 font-semibold">
                  ${car.price}/day
                </p>

                <p className="text-sm text-gray-400">
                  ⭐ {car.rating} / 5
                </p>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default ResultsPage;