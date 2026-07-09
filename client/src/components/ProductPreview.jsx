const ProductPreview = ({
  name,
  price,
  description,
  image,
  countInStock,
}) => {
  return (
    <div className="sticky top-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Product Preview
      </h2>

      <div className="bg-white border rounded-lg shadow overflow-hidden">
        <img
          src={
            image && image.startsWith("http")
              ? image
              : "https://via.placeholder.com/400x250?text=Product+Image"
          }
          alt="Preview"
          className="h-56 w-full object-cover"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/400x250?text=Invalid+Image";
          }}
        />

        <div className="p-4">
          <h3 className="font-bold text-lg">
            {name || "Product Name"}
          </h3>

          <p className="text-sm text-gray-600 mt-1">
            {description || "Product description will appear here"}
          </p>

          <div className="flex justify-between items-center mt-4">
            <span className="text-xl font-semibold text-green-600">
              ₹{price || "0"}
            </span>

            <span
              className={`text-xs px-2 py-1 rounded ${
                countInStock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {countInStock > 0
                ? `In Stock (${countInStock})`
                : "Out of Stock"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPreview;
