"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to DocuHub
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your premier document management platform
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Getting Started
            </h2>
            <p className="text-gray-600">
              Explore our features and start managing your documents
              efficiently.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
