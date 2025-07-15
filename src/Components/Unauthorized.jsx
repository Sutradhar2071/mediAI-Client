const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div>
        <h1 className="text-4xl font-bold text-red-600 mb-4">🚫 Unauthorized Access</h1>
        <p className="text-gray-600">You do not have permission to view this page.</p>
      </div>
    </div>
  );
};

export default Unauthorized;
