import React from 'react';
import { Button } from '@/components/ui/button';

const ProductsSection: React.FC = () => {
  const products = [
    {
      title: "CoW Protocol",
      description: "Open-source, permissionless DEX aggregation protocol",
      buttonText: "Start building",
      color: "cow-purple"
    },
    {
      title: "CoW Swap",
      description: "The DEX that lets you do what you want",
      buttonText: "Start trading", 
      color: "cow-blue"
    },
    {
      title: "CoW AMM",
      description: "The first MEV-capturing AMM",
      buttonText: "Deposit liquidity",
      color: "cow-green"
    },
    {
      title: "MEV Blocker",
      description: "The best MEV protection RPC under the sun",
      buttonText: "Get protected",
      color: "cow-orange"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-gray-50 rounded-3xl p-8 hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-cow-dark mb-4">{product.title}</h3>
                <p className="text-lg text-gray-600">{product.description}</p>
              </div>
              
              <Button 
                className={`bg-${product.color} text-white hover:opacity-90 transition-all px-6 py-3 rounded-xl font-semibold`}
              >
                {product.buttonText}
              </Button>
              
              {/* Product visual placeholder */}
              <div className="mt-6 h-32 bg-gray-200 rounded-2xl flex items-center justify-center">
                <span className="text-gray-400 font-medium">{product.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;