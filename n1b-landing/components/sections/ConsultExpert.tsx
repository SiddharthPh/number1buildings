import React from 'react';

const ConsultExpert: React.FC = () => {
  return (
    <footer className="bg-charcoal text-bone-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold font-poppins mb-6">Ready to Begin Your Build?</h2>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-6">
          <a href="tel:(336) 710-5598" className="text-2xl font-semibold hover:text-accent-dark transition-colors duration-300">
            (336) 710-5598
          </a>
          <a href="mailto:Sales.Number1Buildings@gmail.com" className="text-2xl font-semibold hover:text-accent-dark transition-colors duration-300">
            Sales.Number1Buildings@gmail.com
          </a>
        </div>
        <p className="text-lg">Available Monday – Saturday, 8 a.m. – 8 p.m. EST.</p>
      </div>
    </footer>
  );
};

export default ConsultExpert;
